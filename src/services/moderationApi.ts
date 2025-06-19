import { apiClient } from '../config/apiClient';
import type { DocumentResponse } from './projectApi';

// Types for moderation data
export interface ModerationProject {
  id: number;
  projectName: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'changes_requested';
  moderationPriority: 'low' | 'normal' | 'high' | 'urgent';
  totalAmountRequested: number;
  submittedAt: string;
  reviewDeadline?: string;
  assignedModeratorId?: number;
  assignedModeratorName?: string;
  primaryImpactArea: string;
  projectCity: string;
  projectState: string;
  companyName: string;
  companyCnpj: string;
  createdByName: string;
  isOverdue: boolean;
  hoursSinceSubmission: number;
  latestAction?: string;
  latestActionAt?: string;
  latestNotes?: string;
  totalModerationActions: number;
  documents?: DocumentResponse[];
}

export interface ModerationStats {
  totalPending: number;
  totalUnderReview: number;
  totalApproved: number;
  totalRejected: number;
  overdueProjects: number;
  highPriorityProjects: number;
  totalInQueue: number;
  avgReviewTimeHours: number;
}

export interface ModerationLog {
  id: number;
  projectId: number;
  projectName?: string;
  moderatorId?: number;
  moderatorName?: string;
  action: string;
  previousStatus?: string;
  newStatus?: string;
  priority: string;
  notes?: string;
  reason?: string;
  automatedAction: boolean;
  ipAddress?: string;
  userAgent?: string;
  additionalData?: Record<string, any>;
  createdAt: string;
}

export interface ModeratorWorkload {
  moderatorId: number;
  moderatorName: string;
  role: string;
  totalAssignedProjects: number;
  activeReviews: number;
  overdueProjects: number;
  urgentProjects: number;
  highPriorityProjects: number;
  avgReviewTimeHours: number;
  totalApproved: number;
  totalRejected: number;
  onTimePercentage: number;
}

export interface ModerationQueueFilters {
  status?: string;
  priority?: string;
  assignedTo?: number;
  submittedAfter?: string;
  submittedBefore?: string;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
  page?: number;
  limit?: number;
}

export interface ApproveProjectData {
  approvalNotes?: string;
  approvedAt?: string;
}

export interface RejectProjectData {
  rejectionReason: string;
  rejectionNotes?: string;
  allowResubmission?: boolean;
}

export interface RequestChangesData {
  changesRequested: string;
  notes?: string;
  responseDeadline?: string;
}

export interface AssignModeratorData {
  moderatorId: number;
  priority?: 'low' | 'normal' | 'high' | 'urgent';
  reviewDeadline?: string;
  assignmentNotes?: string;
}

export interface UpdatePriorityData {
  priority: 'low' | 'normal' | 'high' | 'urgent';
  reason?: string;
}

export interface BulkModerationData {
  projectIds: number[];
  action: 'approve' | 'reject' | 'assign' | 'changePriority';
  data?: Record<string, any>;
  reason?: string;
  notes?: string;
}

class ModerationApiService {
  private readonly baseUrl = '/moderation';

  /**
   * Get moderation queue with filters and pagination
   */
  async getModerationQueue(filters: ModerationQueueFilters = {}): Promise<{ projects: ModerationProject[]; total: number }> {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });
    
    const response = await apiClient.get(`${this.baseUrl}/queue?${params.toString()}`);
    return response.data as { projects: ModerationProject[]; total: number };
  }

  /**
   * Get moderation statistics
   */
  async getModerationStats(): Promise<ModerationStats> {
    const response = await apiClient.get(`${this.baseUrl}/stats`);
    return response.data as ModerationStats;
  }

  /**
   * Get project moderation history
   */
  async getProjectModerationHistory(projectId: number): Promise<ModerationLog[]> {
    const response = await apiClient.get(`${this.baseUrl}/projects/${projectId}/history`);
    return response.data as ModerationLog[];
  }

  /**
   * Get moderator workload data
   */
  async getModeratorWorkload(): Promise<ModeratorWorkload[]> {
    const response = await apiClient.get(`${this.baseUrl}/workload`);
    return response.data as ModeratorWorkload[];
  }

  /**
   * Get a single project for review
   */
  async getProjectForReview(projectId: number): Promise<ModerationProject> {
    const response = await apiClient.get(`${this.baseUrl}/projects/${projectId}`);
    return response.data as ModerationProject;
  }

  /**
   * Approve a project
   */
  async approveProject(projectId: number, data: ApproveProjectData) {
    const response = await apiClient.post(`${this.baseUrl}/projects/${projectId}/approve`, data);
    return response.data;
  }

  /**
   * Reject a project
   */
  async rejectProject(projectId: number, data: RejectProjectData) {
    const response = await apiClient.post(`${this.baseUrl}/projects/${projectId}/reject`, data);
    return response.data;
  }

  /**
   * Request changes to a project
   */
  async requestChanges(projectId: number, data: RequestChangesData) {
    const response = await apiClient.post(`${this.baseUrl}/projects/${projectId}/request-changes`, data);
    return response.data;
  }

  /**
   * Assign project to moderator
   */
  async assignModerator(projectId: number, data: AssignModeratorData) {
    const response = await apiClient.post(`${this.baseUrl}/projects/${projectId}/assign`, data);
    return response.data;
  }

  /**
   * Update project priority
   */
  async updatePriority(projectId: number, data: UpdatePriorityData) {
    const response = await apiClient.put(`${this.baseUrl}/projects/${projectId}/priority`, data);
    return response.data;
  }

  /**
   * Perform bulk moderation actions
   */
  async bulkModeration(data: BulkModerationData) {
    const response = await apiClient.post(`${this.baseUrl}/bulk`, data);
    return response.data;
  }

  /**
   * Get available moderators
   */
  async getAvailableModerators() {
    const response = await apiClient.get(`${this.baseUrl}/moderators`);
    return response.data;
  }

  /**
   * Get moderation performance metrics
   */
  async getPerformanceMetrics(startDate?: string, endDate?: string) {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    
    const response = await apiClient.get(`${this.baseUrl}/metrics?${params.toString()}`);
    return response.data;
  }

  /**
   * Auto-assign project to available moderator
   */
  async autoAssignProject(projectId: number, method: 'least_loaded' | 'round_robin' = 'least_loaded') {
    const response = await apiClient.post(`${this.baseUrl}/projects/${projectId}/auto-assign`, { method });
    return response.data;
  }

  /**
   * Add moderation note
   */
  async addNote(projectId: number, notes: string) {
    const response = await apiClient.post(`${this.baseUrl}/projects/${projectId}/notes`, { notes });
    return response.data;
  }

  /**
   * Get moderation dashboard data (stats + recent activity)
   */
  async getDashboardData() {
    const response = await apiClient.get(`${this.baseUrl}/dashboard`);
    return response.data;
  }
}

export const moderationApi = new ModerationApiService(); 