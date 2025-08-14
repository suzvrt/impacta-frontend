// Authentication interfaces
export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  profileImage?: string;
  createdAt: string;
  lastLogin?: string;
  isVerified: boolean;
  companyId?: number; // Optional - admin/super_admin users may not have a company
  
  // LGPD Compliance Fields
  documentVerificationStatus: DocumentVerificationStatus;
  termsAccepted: boolean;
  privacyPolicyAccepted: boolean;
  dataProcessingConsent: boolean;
  marketingConsent: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface ConsentStatus {
  isValid: boolean;
  missingConsents: string[];
}

export interface LoginResponse {
  user: User;
  company?: {
    id: number;
    name: string;
    type: string;
    cnpj: string;
    description?: string;
    website?: string;
  };
  // Tokens are now managed via HttpOnly cookies, not returned in response
  tokens?: {
    accessToken: string;
    refreshToken: string;
  };
  consentStatus?: ConsentStatus;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  consentStatus: ConsentStatus | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
  updateConsent: (consentData: BulkConsentUpdateDto) => Promise<void>;
}

export type UserRole = 
  | 'admin'
  | 'company' // Beneficiary company representative
  | 'investor_company' // Investor company representative
  | 'super_admin';

export type DocumentVerificationStatus = 
  | 'pending'
  | 'in_progress'
  | 'approved'
  | 'rejected'
  | 'requires_update';

export interface RoleConfig {
  name: string;
  description: string;
  redirectPath: string;
  permissions: string[];
}

export const ROLE_CONFIGS: Record<UserRole, RoleConfig> = {
  admin: {
    name: 'Administrador',
    description: 'Administrador da plataforma com acesso total',
    redirectPath: '/projects',
    permissions: ['manage_users', 'manage_projects', 'manage_investments', 'view_analytics']
  },
  company: {
    name: 'Empresa Beneficiária',
    description: 'Representante de uma empresa que busca investimento',
    redirectPath: '/projects',
    permissions: ['create_projects', 'manage_projects', 'view_investments', 'view_analytics', 'report_impact']
  },
  investor_company: {
    name: 'Empresa Investidora',
    description: 'Representante de uma empresa que gerencia investimentos',
    redirectPath: '/projects',
    permissions: ['view_projects', 'create_investments', 'manage_company_investments', 'view_company_portfolio', 'view_analytics', 'manage_investment_team']
  },
  super_admin: {
    name: 'Administrador',
    description: 'Administrador do sistema com todos os privilégios',
    redirectPath: '/projects',
    permissions: ['*']
  }
};

// LGPD Consent Management Interfaces
export interface ConsentUpdateDto {
  consentType: 'terms' | 'privacy' | 'data_processing' | 'marketing' | 'cookies';
  consentGiven: boolean;
  consentVersion?: string;
  withdrawalReason?: string;
  consentMethod?: 'web_form' | 'api' | 'phone' | 'email';
  legalBasis?: string;
  geolocation?: Record<string, unknown>;
}

export interface BulkConsentUpdateDto {
  termsAccepted?: boolean;
  privacyPolicyAccepted?: boolean;
  dataProcessingConsent?: boolean;
  marketingConsent?: boolean;
  termsVersion?: string;
  privacyPolicyVersion?: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface ConsentHistoryItem {
  id: number;
  consentType: string;
  consentGiven: boolean;
  consentVersion?: string;
  ipAddress?: string;
  userAgent?: string;
  consentMethod: string;
  legalBasis?: string;
  withdrawalReason?: string;
  createdAt: string;
}

// Investor Company specific interfaces
export interface InvestorCompany {
  id: number;
  name: string;
  description: string;
  website?: string;
  logoUrl?: string;
  foundedAt: string;
  headquarters: string;
  totalAssets: number;
  focusAreas: string[];
  investmentStrategy: string;
  minimumInvestment: number;
  maximumInvestment: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// Beneficiary Company interfaces (companies that receive investments)
export interface BeneficiaryCompany {
  id: number;
  name: string;
  description: string;
  website?: string;
  logoUrl?: string;
  foundedAt: string;
  headquarters: string;
  category: 'ngo' | 'social_enterprise' | 'cooperative' | 'other';
  beneficiaries: number;
  focusAreas: string[];
  isVerified: boolean;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface CompanyTeamMember {
  id: number;
  userId: number;
  companyId: number;
  name: string;
  email: string;
  position: string;
  permissions: string[];
  joinedAt: string;
  isActive: boolean;
}

export interface InvestorCompanyPortfolio {
  totalInvested: number;
  activeInvestments: number;
  completedInvestments: number;
  pendingInvestments: number;
  averageReturn: number;
  totalReturn: number;
  riskLevel: 'low' | 'medium' | 'high';
  diversificationScore: number;
  impactScore: number;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface AuthError {
  message: string;
  code?: string;
  validationErrors?: ValidationError[];
} 