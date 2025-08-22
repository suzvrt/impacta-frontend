import { api } from './api';

export interface CreateProjectData {
  // Project Identification
  project_name: string;
  executive_summary: string;
  general_objective: string;
  specific_objectives: string[];
  primary_impact_area: string;
  sdgs?: string[]; // SDG numbers as string array
  
  // Project Location
  project_city: string;
  project_state: string;
  project_country?: string;
  project_region?: string;
  
  // Project Details
  full_description: string;
  target_audience_profile: string;
  estimated_beneficiaries?: number;
  methodology: string;
  timeline_description?: string;
  success_indicators: string[];
  
  // Timeline
  start_date?: string;
  end_date?: string;
  duration_months?: number;
  
  // Budget Information
  total_amount_requested: number;
  has_other_funding_sources?: boolean;
  other_funding_description?: string;
  other_funding_amount?: number;
  preferred_disbursement_method?: string;
  disbursement_notes?: string;
  
  // Project Milestones
  milestones?: CreateMilestoneData[];
  
  // Project Documents
  documents?: CreateDocumentData[];
  
  // Project Images
  project_images?: CreateImageData[];
  
  // Promotional Video
  promotional_video_url?: string;
  promotional_video_platform?: string;
  promotional_video_embed_id?: string;
  promotional_video_description?: string;
}

export interface CreateMilestoneData {
  milestone_name: string;
  milestone_description?: string;
  planned_date: string;
  deliverables?: string[];
  notes?: string;
}

export interface CreateDocumentData {
  document_name: string;
  document_type: string;
  description?: string;
  is_public?: boolean;
  version?: string;
  // Add file property for handling file uploads during draft operations
  file?: File;
  hasFile?: boolean;
  documentId?: number;
}

export interface CreateImageData {
  id?: string;
  file?: File;
  altText?: string;
  isPrimary?: boolean;
  displayOrder?: number;
  url?: string;
  hasFile?: boolean;
  imageId?: number;
}

export interface ProjectResponse {
  id: number;
  name: string;
  executiveSummary: string;
  generalObjective: string;
  specificObjectives: string[];
  primaryImpactArea: string;
  sdgs: string[]; // SDG numbers as string array
  projectCity: string;
  projectState: string;
  projectCountry: string;
  description: string;
  targetAudienceProfile: string;
  estimatedBeneficiaries?: number;
  methodology: string;
  successIndicators: string[];
  startDate?: string;
  endDate?: string;
  durationMonths?: number;
  totalAmountRequested: number;
  hasOtherFundingSources: boolean;
  otherFundingDescription?: string;
  otherFundingAmount?: number;
  preferredDisbursementMethod: string;
  disbursementNotes?: string;
  status: string;
  beneficiaryCompanyId: number;
  createdBy?: number;
  createdAt: string;
  updatedAt: string;
  milestones?: MilestoneResponse[];
  documents?: DocumentResponse[];
  
  // Project Images
  images?: ProjectImageResponse[];
  imageUrl?: string; // Legacy field for backward compatibility (primary image URL)
  primaryImageUrl?: string; // Computed from primary image
  
  // Promotional Video
  promotionalVideoUrl?: string;
  promotionalVideoPlatform?: string;
  promotionalVideoEmbedId?: string;
  promotionalVideoDescription?: string;
}

export interface MilestoneResponse {
  id: number;
  projectId: number;
  milestoneName: string;
  milestoneDescription?: string;
  plannedDate: string;
  actualDate?: string;
  completionPercentage: number;
  status: string;
  deliverables?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentResponse {
  id: number;
  projectId: number;
  documentName: string;
  documentType: string;
  documentUrl: string;
  fileSizeBytes?: number;
  mimeType?: string;
  uploadedBy?: number;
  isPublic: boolean;
  description?: string;
  version: string;
  uploadedAt: string;
}

// Image-related interfaces
export interface ProjectImageResponse {
  id: number;
  projectId: number;
  filename: string;
  originalFilename: string;
  url: string;
  altText?: string;
  fileSizeBytes: number;
  mimeType: string;
  widthPx: number;
  heightPx: number;
  isPrimary: boolean;
  displayOrder?: number;
  uploadedBy: number;
  uploadedAt: string;
}

export interface ImageUploadData {
  altText?: string;
  isPrimary?: boolean;
  displayOrder?: number;
}

// Project Report Interfaces
export interface SDGImpactAnalysis {
  sdgNumber: string;
  sdgTitle: string;
  impactScore: number;
  impactDescription: string;
  keyContributions: string[];
  potentialImprovements: string[];
  metrics: {
    directImpact: number;
    indirectImpact: number;
    sustainabilityScore: number;
  };
}

export interface ProjectImpactReport {
  overallImpactScore: number;
  sdgAnalyses: SDGImpactAnalysis[];
  summary: string;
  recommendations: string[];
  methodology: string;
  confidence: number;
}

export interface ProjectReportData {
  projectId: number;
  projectName: string;
  status: string;
  executiveSummary: string;
  generalObjective: string;
  specificObjectives: string[];
  primaryImpactArea: string;
  projectCity: string;
  projectState: string;
  description: string;
  methodology: string;
  targetAudienceProfile: string;
  estimatedBeneficiaries?: number;
  durationMonths?: number;
  totalAmountRequested: number;
  startDate?: string;
  endDate?: string;
  successIndicators: string[];
  sdgs: string[];
  milestones: any[];
  documents: any[];
  images: any[];
  investments: any[];
  impactMetrics: any[];
  company: any;
  impactScore?: number;
  createdAt: string;
  updatedAt: string;
  impactAnalysis?: ProjectImpactReport;
}

export interface ProjectReportResponse {
  success: boolean;
  report: ProjectReportData;
  generatedAt: string;
  generatedBy: number;
  message: string;
}

export const projectApi = {
  /**
   * Create a new project
   */
  create: async (projectData: CreateProjectData): Promise<ProjectResponse> => {
    const response = await api.post<ProjectResponse>('/projects', projectData);
    return response.data;
  },

  /**
   * Get all projects (authenticated)
   */
  getAll: async (): Promise<ProjectResponse[]> => {
    const response = await api.get<ProjectResponse[]>('/projects');
    return response.data;
  },

  /**
   * Get all public projects (no authentication required)
   */
  getAllPublic: async (): Promise<ProjectResponse[]> => {
    const response = await api.get<ProjectResponse[]>('/projects/public');
    return response.data;
  },

  /**
   * Get a specific project by ID
   */
  getById: async (id: number): Promise<ProjectResponse> => {
    const response = await api.get<ProjectResponse>(`/projects/${id}`);
    return response.data;
  },

  /**
   * Update a project
   */
  update: async (id: number, projectData: Partial<CreateProjectData>): Promise<ProjectResponse> => {
    const response = await api.patch<ProjectResponse>(`/projects/${id}`, projectData);
    return response.data;
  },

  /**
   * Delete a project
   */
  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`);
  },

  // Draft Management Methods
  drafts: {
    /**
     * Create a new project draft
     */
    create: async (projectData: Partial<CreateProjectData>): Promise<ProjectResponse> => {
      const response = await api.post<ProjectResponse>('/my-drafts', projectData);
      return response.data;
    },

    /**
     * Get all user drafts
     */
    getAll: async (): Promise<ProjectResponse[]> => {
      const response = await api.get<ProjectResponse[]>('/my-drafts');
      return response.data;
    },

    /**
     * Update a draft
     */
    update: async (id: number, projectData: Partial<CreateProjectData>): Promise<ProjectResponse> => {
      const response = await api.patch<ProjectResponse>(`/my-drafts/${id}`, projectData);
      return response.data;
    },

    /**
     * Submit a draft for review
     */
    submit: async (id: number): Promise<ProjectResponse> => {
      const response = await api.post<ProjectResponse>(`/my-drafts/${id}/submit`);
      return response.data;
    },

    /**
     * Delete a draft
     */
    delete: async (id: number): Promise<{ message: string }> => {
      const response = await api.delete<{ message: string }>(`/my-drafts/${id}`);
      return response.data;
    },
  },

  /**
   * Update a submitted or approved project (reverts to submitted status)
   */
  updateSubmittedProject: async (id: number, projectData: Partial<CreateProjectData>): Promise<ProjectResponse> => {
    const response = await api.patch<ProjectResponse>(`/projects/${id}/edit-submitted`, projectData);
    return response.data;
  },

  // Document-related API calls
  documents: {
    /**
     * Upload a document for a project
     */
    upload: async (
      projectId: number,
      file: File,
      documentData: CreateDocumentData
    ): Promise<DocumentResponse> => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('document_name', documentData.document_name);
      formData.append('document_type', documentData.document_type);
      if (documentData.description) {
        formData.append('description', documentData.description);
      }
      if (documentData.is_public !== undefined) {
        formData.append('is_public', documentData.is_public.toString());
      }
      if (documentData.version) {
        formData.append('version', documentData.version);
      }

      const response = await api.post<DocumentResponse>(`/projects/${projectId}/documents/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // 60 seconds timeout for file uploads
      });
      return response.data;
    },

    /**
     * Get all documents for a project
     */
    getAll: async (projectId: number, includePrivate?: boolean): Promise<DocumentResponse[]> => {
      const params = includePrivate ? { include_private: includePrivate } : {};
      const response = await api.get<DocumentResponse[]>(`/projects/${projectId}/documents`, { params });
      return response.data;
    },

    /**
     * Get a specific document
     */
    getById: async (projectId: number, documentId: number): Promise<DocumentResponse> => {
      const response = await api.get<DocumentResponse>(`/projects/${projectId}/documents/${documentId}`);
      return response.data;
    },

    /**
     * Delete a document
     */
    delete: async (projectId: number, documentId: number): Promise<{ message: string }> => {
      const response = await api.delete<{ message: string }>(`/projects/${projectId}/documents/${documentId}`);
      return response.data;
    },

    /**
     * Upload file for existing document
     */
    uploadFileForDocument: async (
      projectId: number,
      documentId: number,
      file: File
    ): Promise<DocumentResponse> => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post<DocumentResponse>(`/projects/${projectId}/documents/${documentId}/upload-file`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // 60 seconds timeout for file uploads
      });
             return response.data;
     },
   },

  // Image Management Methods
  images: {
    /**
     * Upload images for a project
     */
    upload: async (
      projectId: number, 
      files: File[], 
      imageData: ImageUploadData[] = []
    ): Promise<ProjectImageResponse[]> => {
      const formData = new FormData();
      
      // Add files
      files.forEach((file) => {
        formData.append('images', file);
      });
      
      // Add metadata for each image
      imageData.forEach((data, index) => {
        if (data.altText) {
          formData.append(`altText_${index}`, data.altText);
        }
        if (data.isPrimary !== undefined) {
          formData.append(`isPrimary_${index}`, data.isPrimary.toString());
        }
        if (data.displayOrder !== undefined) {
          formData.append(`displayOrder_${index}`, data.displayOrder.toString());
        }
      });
      
      const response = await api.post<ProjectImageResponse[]>(
        `/projects/${projectId}/images/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          timeout: 60000, // 60 seconds timeout for file uploads
        }
      );
      return response.data;
    },

    /**
     * Get all images for a project
     */
    getAll: async (projectId: number): Promise<ProjectImageResponse[]> => {
      const response = await api.get<ProjectImageResponse[]>(`/projects/${projectId}/images`);
      return response.data;
    },

    /**
     * Get a specific image
     */
    getById: async (projectId: number, imageId: number): Promise<ProjectImageResponse> => {
      const response = await api.get<ProjectImageResponse>(`/projects/${projectId}/images/${imageId}`);
      return response.data;
    },

    /**
     * Update image metadata
     */
    update: async (
      projectId: number, 
      imageId: number, 
      updateData: Partial<ImageUploadData>
    ): Promise<ProjectImageResponse> => {
      const response = await api.put<ProjectImageResponse>(
        `/projects/${projectId}/images/${imageId}`,
        updateData
      );
      return response.data;
    },

    /**
     * Delete an image
     */
    delete: async (projectId: number, imageId: number): Promise<{ message: string }> => {
      const response = await api.delete<{ message: string }>(`/projects/${projectId}/images/${imageId}`);
      return response.data;
    },

    /**
     * Set image as primary
     */
    setPrimary: async (projectId: number, imageId: number): Promise<ProjectImageResponse> => {
      const response = await api.put<ProjectImageResponse>(
        `/projects/${projectId}/images/${imageId}/primary`
      );
      return response.data;
    },

    /**
     * Reorder images
     */
    reorder: async (
      projectId: number, 
      imageOrders: { imageId: number; displayOrder: number }[]
    ): Promise<ProjectImageResponse[]> => {
      const response = await api.put<ProjectImageResponse[]>(
        `/projects/${projectId}/images/reorder`,
        { imageOrders }
      );
      return response.data;
    },

    /**
     * Get primary image URL
     */
    getPrimaryUrl: async (projectId: number): Promise<string | null> => {
      try {
        const response = await api.get<{ url: string }>(`/projects/${projectId}/images/primary/url`);
        return response.data.url;
      } catch (error) {
        return null;
      }
    },

    /**
     * Upload file for existing image
     */
    uploadFileForImage: async (
      projectId: number,
      imageId: number,
      file: File
    ): Promise<ProjectImageResponse> => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post<ProjectImageResponse>(
        `/projects/${projectId}/images/${imageId}/upload-file`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
  },

  /**
   * Generate a comprehensive project report
   * Only available for admins on completed projects
   */
  generateReport: async (projectId: number): Promise<ProjectReportResponse> => {
    const response = await api.post<ProjectReportResponse>(`/projects/${projectId}/report`);
    return response.data;
  },

  /**
   * Download a comprehensive project report as PDF
   * Only available for admins on completed projects
   */
  downloadReportPdf: async (projectId: number): Promise<void> => {
    try {
      const response = await api.get(`/projects/${projectId}/report/pdf`, {
        responseType: 'blob',
        timeout: 30000, // Extended timeout for PDF generation (30 seconds)
      });
      
      const blob = response.data as Blob;
      
      // Validate that we received a proper PDF blob
      if (!blob || blob.size === 0) {
        throw new Error('Received empty or invalid PDF data');
      }
      
      // Check if the response is actually an error disguised as a blob
      if (blob.type && blob.type.includes('application/json')) {
        // Try to read the blob as text to get the error message
        const text = await blob.text();
        try {
          const errorData = JSON.parse(text);
          throw new Error(errorData.message || 'Erro no servidor');
        } catch {
          throw new Error('Formato de resposta inválido do servidor');
        }
      }
      
      // Create download blob with proper PDF type
      const downloadBlob = new Blob([blob], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(downloadBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `project-report-${projectId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      // Re-throw with more specific error handling
      if (error.response?.status === 401) {
        throw new Error('Você precisa estar autenticado para baixar o relatório');
      } else if (error.response?.status === 403) {
        throw new Error('Você não tem permissão para acessar este relatório');
      } else if (error.response?.status === 404) {
        throw new Error('Projeto não encontrado');
      } else if (error.response?.status >= 500) {
        throw new Error('Erro interno do servidor. Tente novamente em alguns momentos.');
      } else if (error.message) {
        throw error;
      } else {
        throw new Error('Erro ao baixar o PDF. Verifique sua conexão e tente novamente.');
      }
    }
  },
};