import axios from 'axios';
import { API_CONFIG } from '../config/api';
import { getSessionConfig } from '../config/session';
import { csrfService } from './csrf';
import type { 
  LoginCredentials, 
  User, 
  LoginResponse,
  ConsentStatus,
  BulkConsentUpdateDto,
  ConsentUpdateDto,
  ConsentHistoryItem,
  InvestorCompany, 
  BeneficiaryCompany 
} from '../interfaces/Auth';

interface ProfileResponse {
  user: {
    id: number;
    email: string;
    name: string;
    role: 'admin' | 'company' | 'investor_company' | 'super_admin';
    companyId?: number;
    profileImage?: string;
    isVerified: boolean;
    documentVerificationStatus: string;
    termsAccepted: boolean;
    privacyPolicyAccepted: boolean;
    dataProcessingConsent: boolean;
    marketingConsent: boolean;
    createdAt: string;
  };
  company?: {
    id: number;
    name: string;
    type: string;
    cnpj: string;
    description?: string;
    website?: string;
  } | null;
}

const authApi = axios.create({
  baseURL: API_CONFIG.baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Include cookies in all requests
});

// LocalStorage keys for user data (tokens are now in HttpOnly cookies)
const USER_KEY = 'user_data';
const COMPANY_KEY = 'company_data';
const CONSENT_STATUS_KEY = 'consent_status';
const SESSION_TIMEOUT_KEY = 'session_timeout';
const LAST_ACTIVITY_KEY = 'last_activity';

// Session timeout configuration
const sessionConfig = getSessionConfig();
const SESSION_TIMEOUT_MINUTES = sessionConfig.TIMEOUT_MINUTES;
const WARNING_BEFORE_TIMEOUT_MINUTES = sessionConfig.WARNING_MINUTES;

export const tokenManager = {
  // Tokens are now managed via HttpOnly cookies, so these methods are no-ops
  getToken: (): string | null => {
    // Tokens are now in HttpOnly cookies and cannot be accessed by JavaScript
    return null;
  },
  
  setToken: (): void => {
    // Tokens are set by the server via HttpOnly cookies
  },
  
  getRefreshToken: (): string | null => {
    // Refresh tokens are now in HttpOnly cookies and cannot be accessed by JavaScript
    return null;
  },
  
  setRefreshToken: (): void => {
    // Refresh tokens are set by the server via HttpOnly cookies
  },
  
  removeTokens: (): void => {
    // Tokens are cleared by the server on logout
    // Only clear localStorage data that we manage
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(COMPANY_KEY);
    localStorage.removeItem(CONSENT_STATUS_KEY);
    localStorage.removeItem(SESSION_TIMEOUT_KEY);
    localStorage.removeItem(LAST_ACTIVITY_KEY);
    localStorage.removeItem('auth_failed_attempts');
  },
  
  getUserData: (): User | null => {
    const userData = localStorage.getItem(USER_KEY);
    return userData ? JSON.parse(userData) : null;
  },
  
  setUserData: (user: User): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    // Clear failed attempts when user data is set (successful login)
    localStorage.removeItem('auth_failed_attempts');
  },

  getCompanyData: (): InvestorCompany | BeneficiaryCompany | null => {
    const companyData = localStorage.getItem(COMPANY_KEY);
    return companyData ? JSON.parse(companyData) : null;
  },

  setCompanyData: (company: InvestorCompany | BeneficiaryCompany): void => {
    localStorage.setItem(COMPANY_KEY, JSON.stringify(company));
  },

  getConsentStatus: (): ConsentStatus | null => {
    const consentStatus = localStorage.getItem(CONSENT_STATUS_KEY);
    return consentStatus ? JSON.parse(consentStatus) : null;
  },

  setConsentStatus: (consentStatus: ConsentStatus): void => {
    localStorage.setItem(CONSENT_STATUS_KEY, JSON.stringify(consentStatus));
  },

  // Session timeout management
  updateLastActivity: (): void => {
    localStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
  },

  getLastActivity: (): number => {
    const lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY);
    return lastActivity ? parseInt(lastActivity, 10) : 0;
  },

  isSessionExpired: function(): boolean {
    const lastActivity = this.getLastActivity();
    const now = Date.now();
    const sessionTimeoutMs = SESSION_TIMEOUT_MINUTES * 60 * 1000;
    return (now - lastActivity) > sessionTimeoutMs;
  },

  getTimeUntilExpiry: function(): number {
    const lastActivity = this.getLastActivity();
    const now = Date.now();
    const sessionTimeoutMs = SESSION_TIMEOUT_MINUTES * 60 * 1000;
    const timeElapsed = now - lastActivity;
    return Math.max(0, sessionTimeoutMs - timeElapsed);
  },

  shouldShowWarning: function(): boolean {
    const timeUntilExpiry = this.getTimeUntilExpiry();
    const warningTimeMs = WARNING_BEFORE_TIMEOUT_MINUTES * 60 * 1000;
    return timeUntilExpiry > 0 && timeUntilExpiry <= warningTimeMs;
  },

  extendSession: function(): void {
    this.updateLastActivity();
  },

  // Track failed authentication attempts to prevent loops
  recordFailedAuthAttempt: function(): void {
    const attempts = this.getFailedAuthAttempts();
    localStorage.setItem('auth_failed_attempts', (attempts + 1).toString());
  },

  getFailedAuthAttempts: function(): number {
    const attempts = localStorage.getItem('auth_failed_attempts');
    return attempts ? parseInt(attempts, 10) : 0;
  },

  clearFailedAuthAttempts: function(): void {
    localStorage.removeItem('auth_failed_attempts');
  },

  // Check if we should attempt authentication
  shouldAttemptAuth: function(): boolean {
    const attempts = this.getFailedAuthAttempts();
    const userData = this.getUserData();
    
    // If we have user data, we should attempt auth
    if (userData) {
      return true;
    }
    
    // If no user data and too many failed attempts, don't try
    if (attempts >= 3) {
      return false;
    }
    
    return true;
  }
};

// Request interceptor - tokens are now handled via HttpOnly cookies
authApi.interceptors.request.use(
  (config) => {
    // Ensure credentials (cookies) are included in requests
    config.withCredentials = true;

    // Attach CSRF token for mutating auth requests except login/refresh
    const method = (config.method || '').toLowerCase();
    const isMutating = method === 'post' || method === 'put' || method === 'patch' || method === 'delete';
    const url = config.url || '';
    const skip = url.includes('/auth/login') || url.includes('/auth/refresh');
    if (isMutating && !skip) {
      const token = csrfService.getToken();
      if (token) {
        config.headers = {
          ...config.headers,
          'X-CSRF-Token': token,
        } as any;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config || {};

    // If unauthorized, decide whether we should try a refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      const url: string = originalRequest.url || '';

      const isLoginRequest = url.includes('/auth/login');
      const isLogoutRequest = url.includes('/auth/logout');
      const isRefreshRequest = url.includes('/auth/refresh');
      const isVerifyRequest = url.includes('/auth/verify-token');
      const isConsentRequest = url.includes('/consent/');
      // const isAuthRequest = url.includes('/auth/');

      const isOnPublicPage =
        window.location.pathname === '/' ||
        window.location.pathname.includes('/login') ||
        window.location.pathname.includes('/register');

      // Never attempt refresh for these cases to avoid loops and wrong UX,
      // EXCEPT allow refresh for consent endpoints even on public pages (login flow shows modal there)
      if (
        isLoginRequest ||
        isLogoutRequest ||
        isRefreshRequest ||
        isVerifyRequest ||
        (isOnPublicPage && !isConsentRequest)
      ) {
        return Promise.reject(error);
      }

      // Optional: only attempt refresh for authenticated endpoints (not strictly necessary)
      // if (!isAuthRequest) { /* allow refresh for any request that 401s */ }

  // Check if we should attempt authentication (rate-limit attempts)
  if (!tokenManager.shouldAttemptAuth()) {
    console.warn('Too many failed auth attempts, skipping refresh');
    return Promise.reject(error);
  }

  // Additional Safari-specific check: if we're on iOS and have user data,
  // don't attempt refresh to prevent loops
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const hasUserData = tokenManager.getUserData();

  if (isIOS) {
    console.log('🔄 iOS device detected during refresh attempt', {
      hasUserData: !!hasUserData,
      userAgent: navigator.userAgent.substring(0, 50),
      url: originalRequest.url,
      willSkip: !!hasUserData
    });
  }

  if (isIOS && hasUserData) {
    console.warn('🚫 iOS detected with user data, skipping refresh to prevent loop');
    return Promise.reject(error);
  }

      originalRequest._retry = true;

      try {
        // Try to refresh token using HttpOnly cookies
        await authApi.post('/auth/refresh');

        // Reset session timeout on token refresh
        tokenManager.updateLastActivity();

        // Retry the original request (cookies will be sent automatically)
        return authApi(originalRequest);
      } catch (refreshError) {
        // Refresh failed - likely no/invalid refresh token
        console.warn('Token refresh failed:', refreshError);

        // Record failed attempt
        tokenManager.recordFailedAuthAttempt();

        // Clear user data since authentication is invalid
        tokenManager.removeTokens();

        // Only redirect to login if we're not already there
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    try {
      const response = await authApi.post<LoginResponse>('/auth/login', credentials);
      const { user, company, consentStatus } = response.data;
      
      // Tokens are now set by the server as HttpOnly cookies
      // Initialize session timeout
      tokenManager.updateLastActivity();
      
      // Convert backend user format to frontend User interface
      const frontendUser: User = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        companyId: user.companyId, // Optional - admin users may not have a company
        profileImage: user.profileImage,
        isVerified: user.isVerified,
        documentVerificationStatus: user.documentVerificationStatus,
        termsAccepted: user.termsAccepted,
        privacyPolicyAccepted: user.privacyPolicyAccepted,
        dataProcessingConsent: user.dataProcessingConsent,
        marketingConsent: user.marketingConsent,
        createdAt: new Date().toISOString(), // Backend doesn't return this in login
        lastLogin: new Date().toISOString(),
      };
      
      tokenManager.setUserData(frontendUser);

      // Fetch CSRF token after successful login to prepare for mutating requests
      try { await csrfService.fetchToken(); } catch {}

      // Store consent status
      if (consentStatus) {
        tokenManager.setConsentStatus(consentStatus);
      }

      // Store company data if available
      if (company) {
        // Convert backend company format to frontend format
        if (company.type === 'investor') {
          const investorCompany: InvestorCompany = {
            id: company.id,
            name: company.name,
            description: company.description || '',
            website: company.website || '',
            logoUrl: '',
            foundedAt: new Date().toISOString(),
            headquarters: '',
            totalAssets: 0,
            focusAreas: [],
            investmentStrategy: '',
            minimumInvestment: 0,
            maximumInvestment: 0,
            isVerified: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          tokenManager.setCompanyData(investorCompany);
        } else if (company.type === 'beneficiary') {
          const beneficiaryCompany: BeneficiaryCompany = {
            id: company.id,
            name: company.name,
            description: company.description || '',
            website: company.website || '',
            logoUrl: '',
            foundedAt: new Date().toISOString(),
            headquarters: '',
            category: 'social_enterprise',
            beneficiaries: 0,
            focusAreas: [],
            isVerified: true,
            verificationStatus: 'verified',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          tokenManager.setCompanyData(beneficiaryCompany);
        }
      }

      return response.data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  logout: async (): Promise<void> => {
    try {
      console.log('🚪 Starting logout process...');
      const response = await authApi.post('/auth/logout');
      console.log('✅ Logout API call successful:', response.data);
    } catch (error) {
      console.error('❌ Logout API call failed:', error);
    } finally {
      console.log('🧹 Clearing local storage and CSRF token...');
      tokenManager.removeTokens();
      csrfService.clear();
      console.log('✅ Local cleanup completed');
    }
  },

  refreshToken: async (): Promise<{ message: string }> => {
    // Refresh tokens are now handled via HttpOnly cookies
    const response = await authApi.post<{ message: string }>('/auth/refresh');
    
    // Reset session timeout on token refresh
    tokenManager.updateLastActivity();

    return response.data;
  },

  getProfile: async (): Promise<ProfileResponse> => {
    // Backend exposes /auth/me for the current authenticated user
    const response = await authApi.get<ProfileResponse>('/auth/me');
    return response.data;
  },

  changePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    await authApi.post('/auth/change-password', {
      currentPassword,
      newPassword
    });
  },

  requestPasswordReset: async (email: string): Promise<void> => {
    await authApi.post('/auth/request-password-reset', { email });
  },

  resetPassword: async (token: string, newPassword: string): Promise<void> => {
    await authApi.post('/auth/reset-password', {
      token,
      newPassword
    });
  },

  // LGPD Consent Management
  updateConsent: async (consentData: ConsentUpdateDto): Promise<void> => {
    await authApi.post('/consent/update', consentData);
  },

  updateBulkConsent: async (consentData: BulkConsentUpdateDto): Promise<void> => {
    await authApi.post('/consent/bulk-update', consentData);
  },

  getConsentHistory: async (): Promise<ConsentHistoryItem[]> => {
    const response = await authApi.get<ConsentHistoryItem[]>('/consent/history');
    return response.data;
  },

  getConsentStatus: async (): Promise<ConsentStatus> => {
    const response = await authApi.get<ConsentStatus>('/consent/status');
    return response.data;
  },

  requestDataDeletion: async (reason: string): Promise<void> => {
    await authApi.post('/consent/request-deletion', { reason });
  },

  // Authentication status - now relies on cached user data
  isAuthenticated: (): boolean => {
    // Since tokens are in HttpOnly cookies, we can't directly check them
    // But we can check if we have cached user data as an indicator
    const userData = tokenManager.getUserData();
    return userData !== null;
  },

  // New method to check authentication status via API call
  checkAuthStatus: async (): Promise<boolean> => {
    try {
      const response = await authApi.get('/auth/verify-token');
      console.log('✅ Auth status check successful:', response.data);
      return true;
    } catch (error) {
      console.log('❌ Auth status check failed:', error);
      return false;
    }
  },

  // Get current user data
  getCurrentUser: (): User | null => {
    return tokenManager.getUserData();
  }
};

export default authApi; 