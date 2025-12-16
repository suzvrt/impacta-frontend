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

// Create base axios instance for auth endpoints (no interceptors to avoid loops)
const authApiBase = axios.create({
  baseURL: API_CONFIG.baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create main axios instance with interceptors for protected endpoints
const authApi = axios.create({
  baseURL: API_CONFIG.baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// LocalStorage keys for user data and tokens
const USER_KEY = 'user_data';
const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const COMPANY_KEY = 'company_data';
const CONSENT_STATUS_KEY = 'consent_status';
const SESSION_TIMEOUT_KEY = 'session_timeout';
const LAST_ACTIVITY_KEY = 'last_activity';

// Session timeout configuration
const sessionConfig = getSessionConfig();
const SESSION_TIMEOUT_MINUTES = sessionConfig.TIMEOUT_MINUTES;
const WARNING_BEFORE_TIMEOUT_MINUTES = sessionConfig.WARNING_MINUTES;

export const tokenManager = {
  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  setToken: (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  setRefreshToken: (token: string): void => {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  },
  
  removeTokens: (): void => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(COMPANY_KEY);
    localStorage.removeItem(CONSENT_STATUS_KEY);
    localStorage.removeItem(SESSION_TIMEOUT_KEY);
    localStorage.removeItem(LAST_ACTIVITY_KEY);
    localStorage.removeItem('auth_failed_attempts');

    // Dispatch custom event to notify AuthContext of auth state change
    window.dispatchEvent(new CustomEvent('auth-state-changed'));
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

// Request interceptor - attach JWT token to requests
authApi.interceptors.request.use(
  (config) => {
    const token = tokenManager.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Attach CSRF token for mutating auth requests except login/refresh
    const method = (config.method || '').toLowerCase();
    const isMutating = method === 'post' || method === 'put' || method === 'patch' || method === 'delete';
    const url = config.url || '';
    const skip = url.includes('/auth/login') || url.includes('/auth/refresh');
    if (isMutating && !skip) {
      const csrfToken = csrfService.getToken();
      if (csrfToken && config.headers) {
        config.headers['X-CSRF-Token'] = csrfToken;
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

    // If unauthorized, try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      const url: string = originalRequest.url || '';

      // Don't refresh for auth endpoints to avoid loops
      if (
        url.includes('/auth/login') ||
        url.includes('/auth/logout') ||
        url.includes('/auth/refresh') ||
        url.includes('/auth/verify-token')
      ) {
        return Promise.reject(error);
      }

      const refreshToken = tokenManager.getRefreshToken();
      if (!refreshToken) {
        // No refresh token available, clear auth and let app handle redirect
        tokenManager.removeTokens();
        // Don't redirect here - let the app's routing handle it naturally
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        // Use base API (no interceptors) to avoid circular calls
        const response = await authApiBase.post('/auth/refresh', { refreshToken });
        const data = response.data as { tokens: { accessToken: string; refreshToken: string } };

        // Update tokens with new ones
        tokenManager.setToken(data.tokens.accessToken);
        tokenManager.setRefreshToken(data.tokens.refreshToken);

        // Update session activity
        tokenManager.updateLastActivity();

        // Retry the original request with new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.tokens.accessToken}`;
        }
        return authApi(originalRequest);
      } catch (refreshError) {
        console.warn('Token refresh failed:', refreshError);

        // Clear tokens - let the app's routing handle redirect naturally
        tokenManager.removeTokens();

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    try {
      // Use base API (no interceptors) for login
      const response = await authApiBase.post<LoginResponse>('/auth/login', credentials);
      const data = response.data;
      const { user, company, tokens, consentStatus } = data;

      // Store tokens
      if (tokens) {
        tokenManager.setToken(tokens.accessToken);
        tokenManager.setRefreshToken(tokens.refreshToken);
      }

      // Initialize session timeout
      tokenManager.updateLastActivity();

      // Convert backend user format to frontend User interface
      const frontendUser: User = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        companyId: user.companyId,
        profileImage: user.profileImage,
        isVerified: user.isVerified,
        documentVerificationStatus: user.documentVerificationStatus,
        termsAccepted: user.termsAccepted,
        privacyPolicyAccepted: user.privacyPolicyAccepted,
        dataProcessingConsent: user.dataProcessingConsent,
        marketingConsent: user.marketingConsent,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };

      tokenManager.setUserData(frontendUser);

      // Notify auth state change
      window.dispatchEvent(new CustomEvent('auth-state-changed'));

      // Fetch CSRF token after successful login
      try { await csrfService.fetchToken(); } catch {}

      // Store consent status
      if (consentStatus) {
        tokenManager.setConsentStatus(consentStatus);
      }

      // Store company data if available
      if (company) {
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
      // Optional: call logout endpoint to invalidate server-side session
      const token = tokenManager.getToken();
      if (token) {
        await authApiBase.post('/auth/logout', {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      console.log('✅ Logout API call successful');
    } catch (error) {
      console.warn('⚠️ Logout API call failed, but proceeding with local cleanup:', error);
    } finally {
      console.log('🧹 Clearing local storage...');
      tokenManager.removeTokens();
      csrfService.clear();
      console.log('✅ Local cleanup completed');
    }
  },

  refreshToken: async (): Promise<{ tokens: { accessToken: string; refreshToken: string } }> => {
    const refreshToken = tokenManager.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    // Use base API (no interceptors) for refresh
    const response = await authApiBase.post('/auth/refresh', { refreshToken });
    const data = response.data as { tokens: { accessToken: string; refreshToken: string } };

    // Store new tokens
    tokenManager.setToken(data.tokens.accessToken);
    tokenManager.setRefreshToken(data.tokens.refreshToken);

    // Reset session timeout
    tokenManager.updateLastActivity();

    return data;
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

  // Authentication status - check for valid token and user data
  isAuthenticated: (): boolean => {
    const token = tokenManager.getToken();
    const userData = tokenManager.getUserData();
    const result = token !== null && userData !== null;
    console.log('🔐 isAuthenticated check:', { hasToken: !!token, hasUserData: !!userData, result });
    return result;
  },

  // Check authentication status via API call
  checkAuthStatus: async (): Promise<boolean> => {
    try {
      await authApi.get('/auth/verify-token');
      return true;
    } catch (error) {
      console.warn('Auth status check failed:', error);
      return false;
    }
  },

  // Get current user data
  getCurrentUser: (): User | null => {
    return tokenManager.getUserData();
  }
};

export default authApi; 