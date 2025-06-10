// Enums matching backend
export enum InvestmentStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  PENDING = 'pending',
}

export enum InvestorType {
  INDIVIDUAL = 'individual',
  INVESTOR = 'investor',
}

export enum PaymentSchedule {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  ANNUALLY = 'annually',
}

// Individual Investor interface matching backend entity
export interface IndividualInvestor {
  id: number;
  name: string;
  email: string;
  cpf: string;
  createdAt: string; // ISO datetime string, maps to created_at column
  updatedAt: string; // ISO datetime string, maps to updated_at column
}

// Investment interface matching backend entity
export interface Investment {
  id: number;
  projectId: number; // Maps to project_id column
  investorType: InvestorType; // Maps to investor_type column
  investorId: number; // Maps to investor_id column
  investedAmount: number; // Maps to invested_amount column
  currentValue: number; // Maps to current_value column
  returnRate: number; // Maps to return_rate column
  status: InvestmentStatus;
  investedAt: string; // ISO datetime string, maps to invested_at column
  durationMonths?: number; // Maps to duration_months column
  expectedReturn?: number; // Maps to expected_return column
  paymentSchedule?: PaymentSchedule; // Maps to payment_schedule column
  createdAt: string; // ISO datetime string, maps to created_at column
  updatedAt: string; // ISO datetime string, maps to updated_at column
}

// Extended Investment interface with related data for UI components
export interface InvestmentWithDetails extends Investment {
  project: {
    id: number;
    name: string;
    sdgs?: string[];
  };
  investor?: {
    id: number;
    name: string;
    type: InvestorType;
    cpf?: string;
    cnpj?: string;
    sector?: string;
  };
} 