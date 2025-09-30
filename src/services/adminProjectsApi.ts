import { api } from './api';
import { API_CONFIG } from '../config/api';
import { 
  AdminProjectsResponse, 
  AdminProjectsFilters, 
  AdminProject,
  ProjectStatusUpdate,
} from '../interfaces/AdminProject';

export const adminProjectsApi = {
  /**
   * List all projects with filters and pagination
   */
  async getProjects(filters: AdminProjectsFilters): Promise<AdminProjectsResponse> {
    const params = new URLSearchParams();
    
    params.append('page', filters.page.toString());
    params.append('limit', filters.limit.toString());
    params.append('sortBy', filters.sortBy);
    params.append('sortOrder', filters.sortOrder);
    
    if (filters.search) {
      params.append('search', filters.search);
    }
    
    if (filters.status) {
      params.append('status', filters.status);
    }
    
    if (filters.dateFrom) {
      params.append('dateFrom', filters.dateFrom);
    }
    
    if (filters.dateTo) {
      params.append('dateTo', filters.dateTo);
    }

    const response = await api.get<AdminProjectsResponse>(
      `${API_CONFIG.baseURL}/admin/projects?${params.toString()}`
    );
    
    return response.data;
  },

  /**
   * Get a single project by ID
   */
  async getProjectById(id: number): Promise<AdminProject> {
    const response = await api.get<AdminProject>(
      `${API_CONFIG.baseURL}/admin/projects/${id}`
    );
    
    return response.data;
  },

  /**
   * Update project status
   */
  async updateProjectStatus(id: number, data: ProjectStatusUpdate): Promise<{ message: string }> {
    const response = await api.patch<{ message: string }>(
      `${API_CONFIG.baseURL}/admin/projects/${id}/status`,
      data
    );
    
    return response.data;
  },

  // featured toggle not supported by backend schema currently

  /**
   * Delete project
   */
  async deleteProject(id: number): Promise<{ message: string }> {
    const response = await api.delete<{ message: string }>(
      `${API_CONFIG.baseURL}/admin/projects/${id}`
    );
    
    return response.data;
  },
};
