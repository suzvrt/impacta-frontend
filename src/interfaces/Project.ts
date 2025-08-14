// Enums matching backend
export enum ProjectStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  SUSPENDED = 'suspended',
}

export enum ImpactArea {
  EDUCATION = 'education',
  HEALTH = 'health',
  ENVIRONMENT = 'environment',
  SOCIAL_INCLUSION = 'social_inclusion',
  ENTREPRENEURSHIP = 'entrepreneurship',
  CULTURE = 'culture',
  SPORTS = 'sports',
  TECHNOLOGY = 'technology',
  HUMAN_RIGHTS = 'human_rights',
  GENDER_EQUALITY = 'gender_equality',
  POVERTY_REDUCTION = 'poverty_reduction',
  RURAL_DEVELOPMENT = 'rural_development',
  URBAN_DEVELOPMENT = 'urban_development',
  DISASTER_RELIEF = 'disaster_relief',
  FOOD_SECURITY = 'food_security',
  WATER_SANITATION = 'water_sanitation',
  RENEWABLE_ENERGY = 'renewable_energy',
  ECONOMIC_DEVELOPMENT = 'economic_development',
  INFRASTRUCTURE = 'infrastructure',
  CAPACITY_BUILDING = 'capacity_building',
}

export enum DisbursementMethod {
  LUMP_SUM = 'lump_sum',
  BY_PHASES = 'by_phases',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  MILESTONE_BASED = 'milestone_based',
  REIMBURSEMENT = 'reimbursement',
  OTHER = 'other',
}

export enum VideoPlatform {
  YOUTUBE = 'youtube',
  TIKTOK = 'tiktok',
}

// Import from API types
import type { ProjectImageResponse, DocumentResponse, MilestoneResponse } from '../services/projectApi';

// Core Project interface matching new backend entity
export interface Project {
  id: number;
  beneficiaryCompanyId: number;
  createdBy?: number;
  
  // Project Identification
  name: string; // project_name
  executiveSummary: string;
  generalObjective: string;
  specificObjectives: string[];
  primaryImpactArea: ImpactArea;
  
  // Project Location
  projectCity: string;
  projectState: string;
  projectCountry: string;
  projectRegion?: string;
  
  // Project Details
  description: string; // full_description
  targetAudienceProfile: string;
  estimatedBeneficiaries?: number;
  methodology: string;
  timelineDescription?: string;
  successIndicators: string[];
  specificCharacteristics: Record<string, unknown>;
  
  // Timeline
  startDate?: string; // ISO date string
  endDate?: string; // ISO date string
  durationMonths?: number;
  
  // Budget Information
  totalAmountRequested: number;
  hasOtherFundingSources: boolean;
  otherFundingDescription?: string;
  otherFundingAmount?: number;
  preferredDisbursementMethod: DisbursementMethod;
  disbursementNotes?: string;
  
  // Status and Approval
  status: ProjectStatus;
  approvalNotes?: string;
  approvedBy?: number;
  approvedAt?: string; // ISO datetime string
  submittedAt?: string; // ISO datetime string
  
  // Impact Metrics
  impactScore?: number; // 0-100 calculated impact score
  
  // Promotional Video
  promotionalVideoUrl?: string;
  promotionalVideoPlatform?: VideoPlatform;
  promotionalVideoEmbedId?: string;
  promotionalVideoDescription?: string;
  
  // Project Images
  images?: ProjectImageResponse[];
  primaryImageUrl?: string; // Computed from primary image
  
  // Project Documents
  documents?: DocumentResponse[];
  
  // Project Milestones
  milestones?: MilestoneResponse[];
  
  // SDGs (from project_sdgs table)
  sdgs: string[]; // Array of SDG numbers as strings
  
  // Metadata
  createdAt: string; // ISO datetime string
  updatedAt: string; // ISO datetime string
}

// Legacy properties for backward compatibility (computed/derived)
export interface ProjectLegacyCompat {
  // These are computed from the new structure for backward compatibility
  targetAmount: number; // Maps to totalAmountRequested
  currentAmount: number; // Will be calculated from investments
  progress: number; // Will be calculated from milestones/investments
  companyId: number; // Maps to beneficiaryCompanyId
  category: string; // Maps to primaryImpactArea
  theme?: string; // Maps to methodology or timelineDescription
  imageUrl?: string; // Not in current schema, will be undefined
}

// Extended interface that includes both new and legacy properties
export interface ProjectWithLegacy extends Project, ProjectLegacyCompat {}

// Project Statistics interface (separate entity in backend)
export interface ProjectStatistics {
  projectId: number; // Primary key, maps to project_id column
  totalInvestors: number; // Maps to total_investors column
  totalRaised: number; // Maps to total_raised column
  targetAmount: number; // Maps to target_amount column
  progress: number; // Maps to progress column
  activeInvestments: number; // Maps to active_investments column
  averageInvestment: number; // Maps to average_investment column
  lastMonthInvestments: number; // Maps to last_month_investments column
  updatedAt: string; // ISO datetime string, maps to updated_at column
}

// Project Impact Metric interface (separate entity in backend)
export interface ProjectImpactMetric {
  id: number;
  projectId: number;
  metricKey: string;
  metricValue: number;
  createdAt: string; // ISO datetime string
}

// Extended project interface with related data
export interface ProjectWithStats extends ProjectWithLegacy {
  statistics?: ProjectStatistics;
  impactMetrics?: ProjectImpactMetric[];
}

// Legacy interface for backward compatibility - will be deprecated
export interface ProjectInvestment {
  id: number;
  projectId: number;
  investedAmount: number;
  currentValue: number;
  returnRate: number;
  status: 'active' | 'completed' | 'pending';
  investedAt: string;
  investor?: {
    type: 'individual' | 'investor';
    id: number;
    name: string;
    cpf?: string;
    cnpj?: string;
    sector?: string;
  };
}
  