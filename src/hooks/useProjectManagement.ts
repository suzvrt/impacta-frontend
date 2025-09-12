import { useState, useEffect } from 'react';
import { projectManagementApi } from '../services/projectManagementApi';
import { ProjectManagementPanel } from '../interfaces/ProjectManagement';
import { useToast } from './useToast';

export const useProjectManagement = (projectId: number) => {
  const { showToast } = useToast();
  const [data, setData] = useState<ProjectManagementPanel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const panelData = await projectManagementApi.getProjectManagementPanel(projectId);
      setData(panelData);
    } catch (err) {
      console.error('Error loading project management panel:', err);
      setError('Erro ao carregar dados do projeto');
      showToast('Erro ao carregar dados do projeto', 'error');
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    await loadData();
  };

  useEffect(() => {
    if (projectId) {
      loadData();
    }
  }, [projectId]);

  return {
    data,
    loading,
    error,
    refreshData,
  };
};
