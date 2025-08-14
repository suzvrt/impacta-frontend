import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { useAuth } from '../components/auth';

interface MilestoneUpdate {
  milestoneId: number;
  status?: string;
  evidenceFiles?: File[];
}

interface ExternalInvestment {
  fundingSourceName: string;
  fundingSourceType: string;
  amount: string;
  expectedDate: string;
  description: string;
}

interface DocumentUpload {
  file: File;
  description?: string;
}

interface UpdateProjectTrackingData {
  milestoneUpdates?: MilestoneUpdate[];
  newExternalInvestments?: ExternalInvestment[];
  newDocuments?: DocumentUpload[];
}

interface ProjectTrackingData {
  project: {
    id: number;
    name: string;
    status: string;
    company: {
      id: number;
      name: string;
    };
  };
  milestones: Array<{
    id: number;
    title: string;
    description: string;
    status: string;
    dueDate: string;
    evidenceFileCount: number;
    lastStatusChange: string;
    lastUpdatedBy?: number;
    evidenceFiles: Array<{
      id: number;
      fileName: string;
      fileUrl: string;
      fileType: string;
      uploadedAt: string;
    }>;
  }>;
  externalInvestments: Array<{
    id: number;
    fundingSourceName: string;
    fundingSourceType: string;
    amount: string;
    status: string;
    expectedDate: string;
    receivedDate?: string;
    description: string;
    createdAt: string;
  }>;
  documents: Array<{
    id: number;
    fileName: string;
    fileUrl: string;
    fileType: string;
    uploadedAt: string;
  }>;
}

interface TrackingHistoryItem {
  id: number;
  changeType: string;
  description: string;
  metadata: Record<string, any>;
  createdAt: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

export const useProjectTracking = (projectId: number) => {
  const { user } = useAuth();
  const [data, setData] = useState<ProjectTrackingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchTrackingData = useCallback(async () => {
    if (!projectId || !user) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get<ProjectTrackingData>(`/projects/${projectId}/tracking`);
      setData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao carregar dados do projeto');
      console.error('Error fetching project tracking data:', err);
    } finally {
      setIsLoading(false);
    }
  }, [projectId, user]);

  const updateTracking = useCallback(async (updateData: UpdateProjectTrackingData) => {
    if (!projectId || !user) {
      throw new Error('Usuário não autenticado ou projeto não encontrado');
    }

    setIsUpdating(true);
    setError(null);

    try {
      // Prepare form data for file uploads
      const formData = new FormData();
      
      // Add milestone updates
      if (updateData.milestoneUpdates?.length) {
        formData.append('milestoneUpdates', JSON.stringify(updateData.milestoneUpdates));
        
        // Add evidence files
        updateData.milestoneUpdates.forEach((milestone) => {
          if (milestone.evidenceFiles?.length) {
            milestone.evidenceFiles.forEach((file, fileIndex) => {
              formData.append(`milestone_${milestone.milestoneId}_evidence_${fileIndex}`, file);
            });
          }
        });
      }

      // Add external investments (align with backend DTO key)
      if (updateData.newExternalInvestments?.length) {
        formData.append('externalInvestments', JSON.stringify(updateData.newExternalInvestments.map((inv) => ({
          ...inv,
          // Backend expects 'investmentDate'
          investmentDate: (inv as any).investmentDate || inv.expectedDate,
          expectedDate: undefined,
        }))));
      }

      // Add documents
      if (updateData.newDocuments?.length) {
        formData.append('newDocuments', JSON.stringify(updateData.newDocuments));
        
        updateData.newDocuments.forEach((doc, index) => {
          formData.append(`document_${index}`, doc.file);
        });
      }

      const response = await api.patch(`/projects/${projectId}/tracking`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Refresh data after successful update
      await fetchTrackingData();

      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao atualizar dados do projeto';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsUpdating(false);
    }
  }, [projectId, user, fetchTrackingData]);

  const addExternalInvestment = useCallback(async (investment: ExternalInvestment) => {
    if (!projectId || !user) {
      throw new Error('Usuário não autenticado ou projeto não encontrado');
    }

    try {
      const payload: any = {
        ...investment,
        investmentDate: (investment as any).investmentDate || investment.expectedDate,
      };
      delete payload.expectedDate;
      const response = await api.post(`/projects/${projectId}/tracking/external-investments`, payload);
      
      // Refresh data after successful addition
      await fetchTrackingData();
      
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao adicionar investimento externo';
      throw new Error(errorMessage);
    }
  }, [projectId, user, fetchTrackingData]);

  const updateExternalInvestment = useCallback(async (investmentId: number, updates: Partial<ExternalInvestment>) => {
    if (!projectId || !user) {
      throw new Error('Usuário não autenticado ou projeto não encontrado');
    }

    try {
      const payload: any = {
        ...updates,
      };
      if ((updates as any).expectedDate) {
        payload.investmentDate = (updates as any).investmentDate || (updates as any).expectedDate;
        delete payload.expectedDate;
      }
      const response = await api.patch(`/projects/${projectId}/tracking/external-investments/${investmentId}`, payload);
      
      // Refresh data after successful update
      await fetchTrackingData();
      
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao atualizar investimento externo';
      throw new Error(errorMessage);
    }
  }, [projectId, user, fetchTrackingData]);

  const removeExternalInvestment = useCallback(async (investmentId: number) => {
    if (!projectId || !user) {
      throw new Error('Usuário não autenticado ou projeto não encontrado');
    }

    try {
      await api.delete(`/projects/${projectId}/tracking/external-investments/${investmentId}`);
      
      // Refresh data after successful removal
      await fetchTrackingData();
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao remover investimento externo';
      throw new Error(errorMessage);
    }
  }, [projectId, user, fetchTrackingData]);

  const getTrackingHistory = useCallback(async (): Promise<TrackingHistoryItem[]> => {
    if (!projectId || !user) {
      throw new Error('Usuário não autenticado ou projeto não encontrado');
    }

    try {
      const response = await api.get<TrackingHistoryItem[]>(`/projects/${projectId}/tracking/history`);
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao carregar histórico';
      throw new Error(errorMessage);
    }
  }, [projectId, user]);

  const uploadDocuments = useCallback(async (files: File[]) => {
    if (!projectId || !user) {
      throw new Error('Usuário não autenticado ou projeto não encontrado');
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    try {
      const response = await api.post(`/projects/${projectId}/tracking/documents`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      // Refresh data after successful upload
      await fetchTrackingData();
      
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao fazer upload dos documentos';
      throw new Error(errorMessage);
    }
  }, [projectId, user, fetchTrackingData]);

  // Fetch data on mount and when dependencies change
  useEffect(() => {
    fetchTrackingData();
  }, [fetchTrackingData]);

  return {
    data,
    isLoading,
    error,
    isUpdating,
    updateTracking,
    addExternalInvestment,
    updateExternalInvestment,
    removeExternalInvestment,
    getTrackingHistory,
    uploadDocuments,
    refetch: fetchTrackingData,
  };
}; 