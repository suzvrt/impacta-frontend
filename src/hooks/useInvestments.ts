import { useState, useCallback } from 'react';
import { api } from '../services/api';

export interface Investment {
  id: number;
  projectId: number;
  investorId: number;
  investorCompanyId?: number;
  individualInvestorId?: number;
  type: string;
  amount: string;
  interestRate?: string;
  termMonths?: number;
  status: string;
  disbursementMethod: string;
  notes?: string;
  rejectionReason?: string;
  approvedBy?: number;
  approvedAt?: string;
  disbursedAt?: string;
  expectedReturnDate?: string;
  terms?: Record<string, any>;
  impactScore?: string;
  createdAt: string;
  updatedAt: string;
  investor: {
    id: number;
    name: string;
    email: string;
  };
  investorCompany?: {
    id: number;
    name: string;
  };
  approver?: {
    id: number;
    name: string;
  };
}

export interface CreateInvestmentData {
  projectId: number;
  type: string;
  amount: string;
  interestRate?: string;
  termMonths?: number;
  disbursementMethod: string;
  notes?: string;
  expectedReturnDate?: string;
  terms?: Record<string, any>;
}

export interface InvestmentStatistics {
  totalInvestments: number;
  totalAmount: number;
  statusBreakdown: Array<{
    status: string;
    count: number;
  }>;
}

export const useInvestments = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createInvestment = useCallback(async (data: CreateInvestmentData): Promise<Investment> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post('/investments', data);
      return response.data as Investment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao criar investimento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getProjectInvestments = useCallback(async (projectId: number): Promise<Investment[]> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get(`/investments/project/${projectId}`);
      return response.data as Investment[];
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao carregar investimentos do projeto';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getMyInvestments = useCallback(async (): Promise<Investment[]> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get('/investments/my-investments');
      return response.data as Investment[];
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao carregar meus investimentos';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getInvestmentById = useCallback(async (id: number): Promise<Investment> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get(`/investments/${id}`);
      return response.data as Investment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao carregar investimento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const approveInvestment = useCallback(async (id: number, notes?: string): Promise<Investment> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post(`/investments/${id}/approve`, { notes });
      return response.data as Investment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao aprovar investimento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const bulkApproveInvestments = useCallback(async (ids: number[], notes?: string): Promise<Investment[]> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.post(`/investments/bulk/approve`, { ids, notes });
      return response.data as Investment[];
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao aprovar em lote';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const rejectInvestment = useCallback(async (id: number, rejectionReason: string): Promise<Investment> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post(`/investments/${id}/reject`, { rejectionReason });
      return response.data as Investment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao rejeitar investimento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const bulkRejectInvestments = useCallback(async (ids: number[], rejectionReason: string): Promise<Investment[]> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.post(`/investments/bulk/reject`, { ids, rejectionReason });
      return response.data as Investment[];
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao rejeitar em lote';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cancelInvestment = useCallback(async (id: number): Promise<Investment> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post(`/investments/${id}/cancel`);
      return response.data as Investment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao cancelar investimento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const disburseInvestment = useCallback(async (id: number, notes?: string): Promise<Investment> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.post(`/investments/${id}/disburse`, { notes });
      return response.data as Investment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao desembolsar investimento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getInvestmentStatistics = useCallback(async (): Promise<InvestmentStatistics> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get('/investments/statistics/overview');
      return response.data as InvestmentStatistics;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao carregar estatísticas';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isLoading,
    error,
    createInvestment,
    getProjectInvestments,
    getMyInvestments,
    getInvestmentById,
    approveInvestment,
    bulkApproveInvestments,
    rejectInvestment,
    bulkRejectInvestments,
    cancelInvestment,
    disburseInvestment,
    getInvestmentStatistics,
    clearError,
  };
}; 