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
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  const checkAuth = async () => {
    if (isCheckingAuth) {
      console.log('🔍 AuthContext: Auth check already in progress, skipping');
      return;
    }

    console.log('🔍 AuthContext: Starting auth check...');
    setIsCheckingAuth(true);

    try {
      console.log('🔍 AuthContext: Checking auth status via API...');
      const isAuth = await authService.checkAuthStatus();
      console.log('🔍 AuthContext: API auth check result:', isAuth);
      
      let userData = tokenManager.getUserData();
      console.log('🔍 AuthContext: Cached user data:', userData ? 'exists' : 'none');

      // If authenticated, ensure we have user data
      if (isAuth && !userData) {
        console.log('🔍 AuthContext: Fetching user profile...');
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
          console.log('🔍 AuthContext: User profile fetched and cached');
        } catch (e) {
          console.warn('❌ AuthContext: Failed to fetch user profile after auth verification:', e);
          // If we can't fetch profile, clear cached data and treat as unauthenticated
          tokenManager.removeTokens();
          setIsAuthenticated(false);
          setUser(null);
          setIsLoading(false);
          return;
        }
      }

      // Update authentication state based on API verification
      console.log('🔍 AuthContext: Updating auth state - isAuth:', isAuth, 'userData:', userData ? 'exists' : 'none');
      setIsAuthenticated(isAuth);
      setUser(isAuth ? userData : null);

      // Clear failed auth attempts on successful auth check
      if (isAuth) {
        tokenManager.clearFailedAuthAttempts();
      }
    } catch (error) {
      console.error('❌ AuthContext: Auth check failed:', error);
      // On any error, clear authentication state
      setIsAuthenticated(false);
      setUser(null);
      tokenManager.removeTokens();
    } finally {
      setIsCheckingAuth(false);
      setIsLoading(false);
      console.log('🔍 AuthContext: Auth check completed');
    }
  };

  const logout = async () => {
    console.log('🚪 AuthContext: Starting logout process...');
    try {
      // Clear local state immediately to prevent race conditions
      console.log('🧹 AuthContext: Clearing local state...');
      setIsAuthenticated(false);
      setUser(null);
      
      // Clear all local storage data immediately
      console.log('🧹 AuthContext: Clearing local storage...');
      tokenManager.removeTokens();
      
      // Call logout API to clear server-side session and cookies
      console.log('🌐 AuthContext: Calling logout API...');
      await authService.logout();
      
      console.log('🔄 AuthContext: Reloading page...');
      // Force a hard reload to clear all cached state
      window.location.reload();
    } catch (error) {
      console.error('❌ AuthContext: Logout error:', error);
      // Even if API call fails, ensure local state is cleared
      setIsAuthenticated(false);
      setUser(null);
      tokenManager.removeTokens();
      
      console.log('🔄 AuthContext: Reloading page after error...');
      // Force a hard reload to clear all cached state
      window.location.reload();
    }
  };

  useEffect(() => {
    // Always check authentication status
    // This ensures consistent auth state across all pages
    checkAuth();
  }, []);

  // Listen for auth state changes (when tokens are cleared)
  useEffect(() => {
    const handleAuthStateChange = () => {
      console.log('🔄 AuthContext: Auth state changed, rechecking auth');
      checkAuth();
    };

    window.addEventListener('auth-state-changed', handleAuthStateChange);
    return () => window.removeEventListener('auth-state-changed', handleAuthStateChange);
  }, []);

  // Debug function to test logout manually
  const debugLogout = async () => {
    console.log('🔍 Debug: Current auth state:', { isAuthenticated, user: user?.email });
    console.log('🔍 Debug: Local storage user data:', tokenManager.getUserData());
    console.log('🔍 Debug: Calling logout...');
    await logout();
  };

  // Expose debug function to window for testing
  if (typeof window !== 'undefined') {
    (window as any).debugLogout = debugLogout;
  }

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