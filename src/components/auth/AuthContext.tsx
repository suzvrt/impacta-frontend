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
      // Always verify authentication status via API call
      // This ensures we have the most up-to-date authentication state
      const isAuth = await authService.checkAuthStatus();
      
      let userData = tokenManager.getUserData();

      // If authenticated, ensure we have user data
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
          // If we can't fetch profile, clear cached data and treat as unauthenticated
          tokenManager.removeTokens();
          setIsAuthenticated(false);
          setUser(null);
          setIsLoading(false);
          return;
        }
      }

      // Update authentication state based on API verification
      setIsAuthenticated(isAuth);
      setUser(isAuth ? userData : null);

      // Clear failed auth attempts on successful auth check
      if (isAuth) {
        tokenManager.clearFailedAuthAttempts();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      // On any error, clear authentication state
      setIsAuthenticated(false);
      setUser(null);
      tokenManager.removeTokens();
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear local state immediately to prevent race conditions
      setIsAuthenticated(false);
      setUser(null);
      
      // Clear all local storage data immediately
      tokenManager.removeTokens();
      
      // Call logout API to clear server-side session and cookies
      await authService.logout();
      
      // Force a page reload to ensure all components are reset
      // This prevents any cached state from interfering with the logout
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
      // Even if API call fails, ensure local state is cleared
      setIsAuthenticated(false);
      setUser(null);
      tokenManager.removeTokens();
      
      // Still redirect to login even if API call failed
      window.location.href = '/login';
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