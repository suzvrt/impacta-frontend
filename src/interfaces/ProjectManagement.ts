export interface ProjectManagementPanel {
  projectId: number;
  projectName: string;
  projectStatus: string;
  startDate?: Date;
  endDate?: Date;
  
  // Milestone statistics
  totalMilestones: number;
  completedMilestones: number;
  inProgressMilestones: number;
  pendingMilestones: number;
  
  // Document statistics
  totalDocuments: number;
  milestoneDocuments: number;
  
  // Activity log count
  totalActivities: number;
  lastActivityAt?: Date;
  
  // Overall progress
  overallProgressPercentage: number;
  
  // Detailed data
  milestones: ProjectMilestone[];
  documents: ProjectDocument[];
  metricProgress: ProjectMetricProgress[];
  activityLog: ProjectActivityLog[];
}

export interface ProjectMilestone {
  id: number;
  milestoneName: string;
  milestoneDescription?: string;
  plannedDate: Date;
  actualDate?: Date;
  completionPercentage: number;
  status: MilestoneStatus;
  deliverables?: string[];
  notes?: string;
  evidenceFileCount: number;
  lastUpdatedBy?: number;
  lastStatusChange: Date;
  completedAt?: Date;
  updatedAt: Date;
}

export interface ProjectDocument {
  id: number;
  projectId: number;
  milestoneId?: number;
  documentName: string;
  documentType: string;
  documentUrl: string;
  fileSizeBytes?: number;
  mimeType?: string;
  uploadedBy?: number;
  isPublic: boolean;
  description?: string;
  version: string;
  uploadedAt: Date;
}

export interface ProjectMetricProgress {
  id: number;
  projectId: number;
  metricKey: string;
  currentValue: number;
  targetValue: number;
  progressPercentage: number;
  updatedBy?: number;
  updatedAt: Date;
}

export interface ProjectActivityLog {
  id: number;
  projectId: number;
  userId?: number;
  activityType: ActivityType;
  activityDescription: string;
  metadata: Record<string, any>;
  createdAt: Date;
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

export enum MilestoneStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  DELAYED = 'delayed',
  CANCELLED = 'cancelled',
  REQUIRES_REVIEW = 'requires_review',
}

export enum ActivityType {
  MILESTONE_STATUS_CHANGE = 'milestone_status_change',
  METRIC_UPDATE = 'metric_update',
  DOCUMENT_UPLOAD = 'document_upload',
  DOCUMENT_DELETE = 'document_delete',
  PROJECT_STATUS_CHANGE = 'project_status_change',
  COMMENT_ADDED = 'comment_added',
  NOTE_ADDED = 'note_added',
  OTHER = 'other',
}

export interface UpdateMilestoneStatusRequest {
  status: MilestoneStatus;
  notes?: string;
}

export interface UpdateMetricProgressRequest {
  metrics: MetricUpdate[];
}

export interface MetricUpdate {
  metricKey: string;
  currentValue: number;
  targetValue: number;
}

export interface UploadDocumentRequest {
  documentName: string;
  documentType: string;
  description?: string;
  milestoneId?: number;
  version?: string;
}
