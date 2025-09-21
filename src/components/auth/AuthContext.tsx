import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService, tokenManager } from '../../services/authApi';
import type { User } from '../../interfaces/Auth';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    try {
      // First check if we have cached user data to avoid unnecessary API calls
      let userData = tokenManager.getUserData();
      
      // If we have user data, assume we're authenticated and skip the API call
      // This prevents loops on Safari where cookies might not be sent properly
      if (userData) {
        setIsAuthenticated(true);
        setUser(userData);
        tokenManager.clearFailedAuthAttempts();
        setIsLoading(false);
        return;
      }

      // Only call the API if we don't have cached user data
      const isAuth = await authService.checkAuthStatus();

      // If authenticated but we don't have cached user data, fetch it
      if (isAuth && !userData) {
        try {
          const profile = await authService.getProfile();
          const frontendUser: User = {
            id: profile.user.id,
            email: profile.user.email,
            name: profile.user.name || profile.user.email,
            role: profile.user.role,
            companyId: profile.user.companyId,
            profileImage: profile.user.profileImage,
            isVerified: profile.user.isVerified ?? true,
            documentVerificationStatus: 'approved',
            termsAccepted: true,
            privacyPolicyAccepted: true,
            dataProcessingConsent: true,
            marketingConsent: false,
            createdAt: profile.user.createdAt || new Date().toISOString(),
            lastLogin: new Date().toISOString(),
          };
          tokenManager.setUserData(frontendUser);
          userData = frontendUser;
        } catch (e) {
          console.warn('Failed to fetch user profile after auth verification:', e);
        }
      }

      // Only update state if we're not already in a logged out state
      // This prevents checkAuth from overriding a logout
      if (isAuthenticated || isAuth) {
        setIsAuthenticated(isAuth);
        setUser(userData || null);
      }

      // Clear failed auth attempts on successful auth check
      if (isAuth && (userData || tokenManager.getUserData())) {
        tokenManager.clearFailedAuthAttempts();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      // Only clear state if we're not already logged out
      if (isAuthenticated) {
        setIsAuthenticated(false);
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear local state immediately to prevent race conditions
      setIsAuthenticated(false);
      setUser(null);
      
      // Clear all local storage data
      tokenManager.removeTokens();
      
      // Call logout API
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
      // Even if API call fails, ensure local state is cleared
      setIsAuthenticated(false);
      setUser(null);
      tokenManager.removeTokens();
    }
  };

  useEffect(() => {
    // Always check authentication status using secure HttpOnly cookies
    // This ensures consistent auth state across all pages
    checkAuth();
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    checkAuth,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 