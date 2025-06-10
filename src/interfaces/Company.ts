import type { ProjectWithStats } from './Project';

// Enums matching backend
export enum CompanyType {
  INVESTOR = 'investor',
  BENEFICIARY = 'beneficiary',
}

export enum BeneficiaryCategory {
  NGO = 'ngo',
  SOCIAL_ENTERPRISE = 'social_enterprise',
  COOPERATIVE = 'cooperative',
  OTHER = 'other',
}

export enum VerificationStatus {
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

// Base Company interface matching backend entity
export interface Company {
  id: number;
  type: CompanyType;
  name: string;
  cnpj: string;
  description?: string;
  foundedAt: string; // ISO date string
  website?: string;
  // Enhanced institutional details fields
  legalStructure?: string;
  sector?: string;
  phone?: string;
  companyEmail?: string;
  zipCode?: string;
  streetAddress?: string;
  city?: string;
  state?: string;
  country?: string;
  complianceStatus?: string;
  requiresModeration: boolean;
  createdAt: string; // ISO datetime string
  updatedAt: string; // ISO datetime string
}

// Company Impact Metric interface (separate entity in backend)
export interface CompanyImpactMetric {
  id: number;
  companyId: number;
  metricKey: string;
  metricValue: string; // Note: backend stores as text, not number
  createdAt: string; // ISO datetime string
}

// Beneficiary Company interface (separate entity in backend)
export interface BeneficiaryCompany extends Company {
  type: CompanyType.BENEFICIARY;
  companyId: number; // Primary key referencing Company.id
  category: BeneficiaryCategory;
  primarySdg: number; // Maps to primary_sdg column
  secondarySdgs?: number[]; // Maps to secondary_sdgs column
  beneficiaries?: number;
  region?: string;
  impactDescription?: string; // Maps to impact_description column
  verificationStatus: VerificationStatus; // Maps to verification_status column
  projects: ProjectWithStats[];
  impactMetrics: CompanyImpactMetric[];
}

// Investor Company interface (separate entity in backend)
export interface InvestorCompany extends Company {
  type: CompanyType.INVESTOR;
  companyId: number; // Primary key referencing Company.id
  totalInvested: number; // Maps to total_invested column
  activeInvestments: number; // Maps to active_investments column
  portfolioSize: number; // Maps to portfolio_size column
  minTicketSize?: number; // Maps to min_ticket_size column
  maxTicketSize?: number; // Maps to max_ticket_size column
  preferredSectors?: string[]; // Maps to preferred_sectors column
  preferredSdgs?: number[]; // Maps to preferred_sdgs column
}

// Union type for any type of company
export type AnyCompany = InvestorCompany | BeneficiaryCompany; 