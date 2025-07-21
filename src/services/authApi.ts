import axios from 'axios';
import { API_CONFIG } from '../config/api';
import { getSessionConfig } from '../config/session';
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
});

// Token management
const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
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
  },
  
  getUserData: (): User | null => {
    const userData = localStorage.getItem(USER_KEY);
    return userData ? JSON.parse(userData) : null;
  },
  
  setUserData: (user: User): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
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
  }
};

// Request interceptor to add auth token
authApi.interceptors.request.use(
  (config) => {
    const token = tokenManager.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      const refreshToken = tokenManager.getRefreshToken();
      if (refreshToken) {
        try {
          const response = await authApi.post<{ accessToken: string; refreshToken: string }>('/auth/refresh', {
            refreshToken
          });
          
          const { accessToken, refreshToken: newRefreshToken } = response.data;
          tokenManager.setToken(accessToken);
          tokenManager.setRefreshToken(newRefreshToken);
          
          // Reset session timeout on token refresh
          tokenManager.updateLastActivity();
          
          // Retry the original request
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          }
          return authApi(originalRequest);
        } catch (refreshError) {
          // Refresh failed, redirect to login
          tokenManager.removeTokens();
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      } else {
        // No refresh token, redirect to login
        tokenManager.removeTokens();
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    try {
      const response = await authApi.post<LoginResponse>('/auth/login', credentials);
      const { user, company, tokens, consentStatus } = response.data;
      
      // Store tokens and user data
      tokenManager.setToken(tokens.accessToken);
      tokenManager.setRefreshToken(tokens.refreshToken);
      
      // Initialize session timeout
      tokenManager.updateLastActivity();
      
      // Convert backend user format to frontend User interface
      const frontendUser: User = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        companyId: user.companyId || 0, // Default to 0 for admin users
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
      await authApi.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      tokenManager.removeTokens();
    }
  },

  refreshToken: async (): Promise<{ accessToken: string; refreshToken: string }> => {
    const refreshToken = tokenManager.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await authApi.post<{ accessToken: string; refreshToken: string }>('/auth/refresh', {
      refreshToken
    });

    const { accessToken, refreshToken: newRefreshToken } = response.data;
    tokenManager.setToken(accessToken);
    tokenManager.setRefreshToken(newRefreshToken);
    
    // Reset session timeout on token refresh
    tokenManager.updateLastActivity();

    return response.data;
  },

  getProfile: async (): Promise<ProfileResponse> => {
    const response = await authApi.get<ProfileResponse>('/auth/profile');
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

  // Authentication status
  isAuthenticated: (): boolean => {
    return !!tokenManager.getToken();
  },

  // Get current user data
  getCurrentUser: (): User | null => {
    return tokenManager.getUserData();
  }
};

export default authApi; 