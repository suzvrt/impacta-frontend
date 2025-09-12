import { apiClient } from '../config/apiClient';
import {
  ProjectManagementPanel,
  UpdateMilestoneStatusRequest,
  UpdateMetricProgressRequest,
  UploadDocumentRequest,
  ProjectDocument,
  ProjectMetricProgress,
} from '../interfaces/ProjectManagement';

export const projectManagementApi = {
  // Get project management panel data
  getProjectManagementPanel: async (projectId: number): Promise<ProjectManagementPanel> => {
    const response = await apiClient.get(`/api/projects/${projectId}/management-panel`);
    return response.data as ProjectManagementPanel;
  },

  // Update milestone status
  updateMilestoneStatus: async (
    milestoneId: number,
    data: UpdateMilestoneStatusRequest,
  ): Promise<void> => {
    await apiClient.patch(`/api/projects/milestones/${milestoneId}/status`, data);
  },

  // Update metric progress
  updateMetricProgress: async (
    projectId: number,
    data: UpdateMetricProgressRequest,
  ): Promise<ProjectMetricProgress[]> => {
    const response = await apiClient.post(`/api/projects/${projectId}/metrics`, data);
    return response.data as ProjectMetricProgress[];
  },

  // Upload document
  uploadDocument: async (
    projectId: number,
    file: File,
    data: UploadDocumentRequest,
  ): Promise<ProjectDocument> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentName', data.documentName);
    formData.append('documentType', data.documentType);
    if (data.description) formData.append('description', data.description);
    if (data.milestoneId) formData.append('milestoneId', data.milestoneId.toString());
    if (data.version) formData.append('version', data.version);

    const response = await apiClient.post(`/api/projects/${projectId}/documents`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data as ProjectDocument;
  },

  // Delete document
  deleteDocument: async (documentId: number): Promise<void> => {
    await apiClient.delete(`/api/projects/documents/${documentId}`);
  },

  // Update project core details
  updateProjectCoreDetails: async (
    projectId: number,
    data: any,
  ): Promise<void> => {
    await apiClient.patch(`/api/projects/${projectId}/core-details`, data);
  },
};
