export interface AdminProject {
  id: number;
  name: string;
  summary: string;
  status: string;
  totalAmountRequested: number;
  createdAt: string;
  updatedAt: string;
  company: {
    id: number;
    name: string;
    cnpj: string;
  };
}

export interface AdminProjectsResponse {
  projects: AdminProject[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AdminProjectsFilters {
  page: number;
  limit: number;
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy: string;
  sortOrder: 'ASC' | 'DESC';
}

export interface ProjectStatusUpdate {
  status: string;
  reason?: string;
}

export interface ProjectFeaturedUpdate {
  featured: boolean;
}
