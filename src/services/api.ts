import axios from 'axios';
import { API_CONFIG } from '../config/api';
import { authService, tokenManager } from './authApi';
import { csrfService, isMutatingMethod } from './csrf';
import type { Investment, InvestmentWithDetails } from '../interfaces/Investment';
import type { ProjectWithStats, ProjectWithLegacy, ProjectStatistics, ProjectImpactMetric } from '../interfaces/Project';
import type { BeneficiaryCompany, InvestorCompany, CompanyImpactMetric } from '../interfaces/Company';

// Note: Retry logic can be added later if needed
// For now, we're focusing on the timeout increase which is the most critical fix

export const api = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: 30000, // 30 second timeout for better reliability
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Include cookies in all requests
});

// Request interceptor - attach JWT Bearer token and optionally CSRF
api.interceptors.request.use(
  (config) => {
    // Backend expects JWT in Authorization header (ExtractJwt.fromAuthHeaderAsBearerToken)
    const token = tokenManager.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Attach CSRF token for mutating requests when CSRF is enforced server-side
    if (isMutatingMethod(config.method)) {
      const token = csrfService.getToken();
      if (token) {
        config.headers = {
          ...config.headers,
          'X-CSRF-Token': token,
        };
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Skip auth retry for blob responses to avoid corrupting binary data
    // This is particularly important for PDF downloads
    if (originalRequest.responseType === 'blob') {
      return Promise.reject(error);
    }
    
    // Only try to refresh token if this is not already a refresh token request
    // and if we're not on a public page (login, register, etc.)
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const { tokenManager } = await import('./authApi');
    const hasUserData = tokenManager.getUserData();

    if (error.response?.status === 401 &&
        !originalRequest._retry &&
        !originalRequest.url?.includes('/auth/refresh') &&
        !originalRequest.url?.includes('/auth/logout') &&
        !window.location.pathname.includes('/login') &&
        !window.location.pathname.includes('/register') &&
        // Only block refresh on iOS if there's user data (indicates potential loop)
        !(isIOS && hasUserData)) {
      
      // Check if we should attempt authentication
      if (!tokenManager.shouldAttemptAuth()) {
        console.warn('Too many failed auth attempts, skipping refresh');
        return Promise.reject(error);
      }
      
      originalRequest._retry = true;
      
      try {
        // Try to refresh token using HttpOnly cookies
        await authService.refreshToken();

        // Ensure CSRF token exists post-authentication
        try { await csrfService.ensureToken(); } catch {}
        
        // Retry the original request (cookies will be sent automatically)
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed - this could be due to:
        // 1. No refresh token exists (user never logged in)
        // 2. Refresh token is invalid/expired
        // 3. Server error
        
        console.warn('Token refresh failed:', refreshError);
        
        // Record failed attempt
        tokenManager.recordFailedAuthAttempt();
        
        // Clear any stored user data since authentication is invalid
        tokenManager.removeTokens();
        
        // Only redirect to login if we're not already there
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
        
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export const projectsApi = {
  getAll: async (): Promise<ProjectWithLegacy[]> => {
    try {
      // Try authenticated endpoint first, fallback to public if it fails
      let response;
      
      try {
        response = await api.get<ProjectWithLegacy[]>(API_CONFIG.endpoints.projects.list);
      } catch (authError) {
        console.warn('Authenticated request failed, trying public endpoint:', authError);
        response = await api.get<ProjectWithLegacy[]>(API_CONFIG.endpoints.projects.listPublic);
      }
      
      return response.data;
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  },

  getAllPublicRanked: async (params?: { limit?: number; offset?: number }): Promise<Array<ProjectWithLegacy & { rankScore?: number }>> => {
    try {
      const query = new URLSearchParams();
      if (params?.limit) query.set('limit', String(params.limit));
      if (params?.offset) query.set('offset', String(params.offset));
      const url = `${API_CONFIG.endpoints.projects.listPublicRanked}${query.toString() ? `?${query.toString()}` : ''}`;
      const response = await api.get<Array<ProjectWithLegacy & { rankScore?: number }>>(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching ranked public projects:', error);
      return [];
    }
  },

  getById: async (id: number): Promise<{ project: ProjectWithStats; company: BeneficiaryCompany } | null> => {
    try {
      // Try authenticated endpoint first, fallback to public if it fails
      let projectResponse;
      
      try {
        projectResponse = await api.get<ProjectWithLegacy>(API_CONFIG.endpoints.projects.detailsAuth(id));
      } catch (authError) {
        console.warn('Authenticated request failed, trying public endpoint:', authError);
        projectResponse = await api.get<ProjectWithLegacy>(API_CONFIG.endpoints.projects.details(id));
      }
      
      const project = projectResponse.data;
      
      if (!project.companyId) {
        return null;
      }
      
      // Fetch company data
      const companyResponse = await api.get<BeneficiaryCompany>(
        API_CONFIG.endpoints.companies.details(project.companyId)
      );
      const company = companyResponse.data;

      if (company.type !== 'beneficiary') {
        return null;
      }

      // Try to fetch statistics and impact metrics separately
      let statistics = undefined;
      let impactMetrics = undefined;

      try {
        const statsResponse = await projectStatisticsApi.getById(id);
        statistics = statsResponse || undefined;
      } catch (error) {
        console.warn('Could not fetch project statistics:', error);
      }

      try {
        const metricsResponse = await projectImpactMetricsApi.getAll();
        impactMetrics = metricsResponse.filter(metric => metric.projectId === id);
      } catch (error) {
        console.warn('Could not fetch project impact metrics:', error);
      }

      // Combine project with statistics and impact metrics
      const projectWithStats: ProjectWithStats = {
        ...project,
        statistics,
        impactMetrics,
      };

      return { project: projectWithStats, company };
    } catch (error) {
      console.error('Error fetching project details:', error);
      return null;
    }
  },

  // Progressive loading methods
  getBasicInfo: async (id: number): Promise<{ project: Partial<ProjectWithLegacy>; company: BeneficiaryCompany } | null> => {
    try {
      // Fetch only essential project data first
      let projectResponse;
      
      try {
        projectResponse = await api.get<ProjectWithLegacy>(API_CONFIG.endpoints.projects.detailsAuth(id));
      } catch (authError) {
        console.warn('Authenticated request failed, trying public endpoint:', authError);
        projectResponse = await api.get<ProjectWithLegacy>(API_CONFIG.endpoints.projects.details(id));
      }
      
      const fullProject = projectResponse.data;
      
      if (!fullProject.companyId) {
        return null;
      }

      // Extract only essential fields for fast initial render
      const basicProject = {
        id: fullProject.id,
        name: fullProject.name,
        executiveSummary: fullProject.executiveSummary,
        status: fullProject.status,
        primaryImpactArea: fullProject.primaryImpactArea,
        projectCity: fullProject.projectCity,
        projectState: fullProject.projectState,
        totalAmountRequested: fullProject.totalAmountRequested,
        estimatedBeneficiaries: fullProject.estimatedBeneficiaries,
        durationMonths: fullProject.durationMonths,
        preferredDisbursementMethod: fullProject.preferredDisbursementMethod,
        imageUrl: fullProject.imageUrl,
        primaryImageUrl: fullProject.primaryImageUrl,
        beneficiaryCompanyId: fullProject.beneficiaryCompanyId,
        companyId: fullProject.companyId,
        impactScore: (fullProject as any).impactScore,
      };
      
      // Fetch company data in parallel
      const companyResponse = await api.get<BeneficiaryCompany>(
        API_CONFIG.endpoints.companies.details(fullProject.companyId)
      );
      const company = companyResponse.data;

      if (company.type !== 'beneficiary') {
        return null;
      }

      return { project: basicProject, company };
    } catch (error) {
      console.error('Error fetching basic project info:', error);
      return null;
    }
  },

  getDetailedInfo: async (id: number): Promise<Partial<ProjectWithLegacy> | null> => {
    try {
      // Fetch complete project data
      let projectResponse;
      
      try {
        projectResponse = await api.get<ProjectWithLegacy>(API_CONFIG.endpoints.projects.detailsAuth(id));
      } catch (authError) {
        console.warn('Authenticated request failed, trying public endpoint:', authError);
        projectResponse = await api.get<ProjectWithLegacy>(API_CONFIG.endpoints.projects.details(id));
      }
      
      const fullProject = projectResponse.data;

      // Return all the detailed fields
      const detailedInfo = {
        description: fullProject.description,
        generalObjective: fullProject.generalObjective,
        specificObjectives: fullProject.specificObjectives,
        targetAudienceProfile: fullProject.targetAudienceProfile,
        methodology: fullProject.methodology,
        startDate: fullProject.startDate,
        endDate: fullProject.endDate,
        timelineDescription: fullProject.timelineDescription,
        successIndicators: fullProject.successIndicators,
        sdgs: fullProject.sdgs,
        hasOtherFundingSources: fullProject.hasOtherFundingSources,
        otherFundingDescription: fullProject.otherFundingDescription,
        otherFundingAmount: fullProject.otherFundingAmount,
        promotionalVideoUrl: fullProject.promotionalVideoUrl,
        promotionalVideoPlatform: fullProject.promotionalVideoPlatform,
        promotionalVideoEmbedId: fullProject.promotionalVideoEmbedId,
        promotionalVideoDescription: fullProject.promotionalVideoDescription,
        images: fullProject.images,
        documents: fullProject.documents,
        milestones: fullProject.milestones,
      };

      return detailedInfo;
    } catch (error) {
      console.error('Error fetching detailed project info:', error);
      return null;
    }
  },

  getStatistics: async (id: number): Promise<{ statistics?: any; impactMetrics?: any[] }> => {
    try {
      const results = await Promise.allSettled([
        projectStatisticsApi.getById(id),
        projectImpactMetricsApi.getAll().then(metrics => 
          metrics.filter(metric => metric.projectId === id)
        ),
      ]);

      const statistics = results[0].status === 'fulfilled' ? results[0].value : undefined;
      const impactMetrics = results[1].status === 'fulfilled' ? results[1].value : undefined;

      return { statistics, impactMetrics };
    } catch (error) {
      console.warn('Error fetching project statistics:', error);
      return {};
    }
  },



  // Start asynchronous report generation (fire-and-forget 204)
  startReportGeneration: async (
    id: number, 
    options?: { reportType?: string; investorId?: number }
  ): Promise<void> => {
    try {
      await api.post(
        API_CONFIG.endpoints.projects.startReportGeneration(id),
        options || {},
        { validateStatus: (s) => s === 204 || (s >= 200 && s < 300) }
      );
      // No content expected; return void
    } catch (error: any) {
      console.error('Error starting report generation:', error);
      
      // Handle new error structure from backend
      const errorData = error.response?.data;
      if (errorData?.errorType) {
        // New structured error format
        throw new Error(errorData.message || 'Erro ao iniciar geração do relatório');
      }
      
      // Fallback for old error handling
      if (error.response?.status === 401) {
        throw new Error('Você precisa estar autenticado para gerar relatórios');
      } else if (error.response?.status === 403) {
        throw new Error('Você não tem permissão para gerar relatórios');
      } else if (error.response?.status === 404) {
        throw new Error('Projeto não encontrado');
      } else if (error.response?.status === 422) {
        throw new Error('Projeto não está elegível para geração de relatórios');
      } else if (error.response?.status === 429) {
        throw new Error('Muitas solicitações. Aguarde alguns minutos antes de tentar novamente.');
      } else if (error.response?.status === 503) {
        throw new Error('Serviço de geração temporariamente indisponível. Tente novamente em alguns minutos.');
      } else {
        throw new Error(error.response?.data?.message || 'Erro ao iniciar geração do relatório');
      }
    }
  },

  // Check report generation status (for latest report)
  getReportStatus: async (id: number): Promise<{
    reportId: number;
    status: string;
    progress?: number;
    cloudinaryUrl?: string;
    filename?: string;
    fileSize?: number;
    generationTimeMs?: number;
    errorMessage?: string;
    createdAt: string;
    generatedAt?: string;
    estimatedCompletion?: string;
    message?: string;
  }> => {
    try {
      const response = await api.get(API_CONFIG.endpoints.projects.reportStatus(id));
      return response.data as {
        reportId: number;
        status: string;
        progress?: number;
        cloudinaryUrl?: string;
        filename?: string;
        fileSize?: number;
        generationTimeMs?: number;
        errorMessage?: string;
        createdAt: string;
        generatedAt?: string;
        estimatedCompletion?: string;
        message?: string;
      };
    } catch (error: any) {
      console.error('Error checking report status:', error);
      
      // Handle new error structure from backend
      const errorData = error.response?.data;
      if (errorData?.errorType) {
        // New structured error format
        throw new Error(errorData.message || 'Erro ao verificar status do relatório');
      }
      
      // Fallback for old error handling
      if (error.response?.status === 401) {
        throw new Error('Você precisa estar autenticado para verificar o status');
      } else if (error.response?.status === 403) {
        throw new Error('Você não tem permissão para acessar este relatório');
      } else if (error.response?.status === 404) {
        throw new Error('Relatório não encontrado');
      } else if (error.response?.status === 410) {
        throw new Error('Relatório expirado. Solicite uma nova geração.');
      } else {
        throw new Error(error.response?.data?.message || 'Erro ao verificar status do relatório');
      }
    }
  },

  // Check specific report generation status
  getSpecificReportStatus: async (id: number, reportId: number): Promise<{
    reportId: number;
    status: string;
    cloudinaryUrl?: string;
    filename?: string;
    fileSize?: number;
    generationTimeMs?: number;
    createdAt: string;
    generatedAt?: string;
    errorMessage?: string;
  }> => {
    try {
      const response = await api.get(API_CONFIG.endpoints.projects.specificReportStatus(id, reportId));
      return response.data as {
        reportId: number;
        status: string;
        cloudinaryUrl?: string;
        filename?: string;
        fileSize?: number;
        generationTimeMs?: number;
        createdAt: string;
        generatedAt?: string;
        errorMessage?: string;
      };
    } catch (error: any) {
      console.error('Error checking specific report status:', error);
      if (error.response?.status === 401) {
        throw new Error('Você precisa estar autenticado para verificar o status');
      } else if (error.response?.status === 403) {
        throw new Error('Você não tem permissão para acessar este relatório');
      } else if (error.response?.status === 404) {
        throw new Error('Relatório não encontrado');
      } else {
        throw new Error(error.response?.data?.message || 'Erro ao verificar status do relatório');
      }
    }
  },

  // Download completed report (simplified - no reportId needed)
  downloadReport: async (id: number): Promise<void> => {
    try {
      console.log('📥 Downloading latest report for project:', { id });
      
      const url = `${API_CONFIG.baseURL}${API_CONFIG.endpoints.projects.downloadReport(id)}`;
      console.log('📥 Download URL:', url);

      // Create a temporary link with authentication header
      const link = document.createElement('a');
      link.href = url;
      link.style.display = 'none';
      
      // Add authorization header via fetch for better control
      const response = await api.get(API_CONFIG.endpoints.projects.downloadReport(id), {
        responseType: 'blob',
      });
      
      // Create blob URL and trigger download
      const blob = new Blob([response.data as BlobPart], { type: 'application/pdf' });
      const blobUrl = window.URL.createObjectURL(blob);
      
      link.href = blobUrl;
      link.download = `relatorio-projeto-${id}-${new Date().toISOString().split('T')[0]}.pdf`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up blob URL
      window.URL.revokeObjectURL(blobUrl);
      
    } catch (error: any) {
      console.error('Error downloading report:', error);
      
      // Handle new error structure from backend
      const errorData = error.response?.data;
      if (errorData?.errorType) {
        // New structured error format
        throw new Error(errorData.message || 'Erro ao baixar relatório');
      }
      
      // Fallback for old error handling
      if (error.response?.status === 401) {
        throw new Error('Você precisa estar autenticado para baixar relatórios');
      } else if (error.response?.status === 403) {
        throw new Error('Você não tem permissão para baixar este relatório');
      } else if (error.response?.status === 404) {
        throw new Error('Relatório não encontrado ou ainda não está pronto');
      } else if (error.response?.status === 410) {
        throw new Error('Relatório expirado. Solicite uma nova geração.');
      } else {
        throw new Error(error.response?.data?.message || 'Erro ao baixar relatório');
      }
    }
  },
};

export const companiesApi = {
  getAll: async (): Promise<BeneficiaryCompany[]> => {
    try {
      const response = await api.get<BeneficiaryCompany[]>(API_CONFIG.endpoints.companies.list);
      const data = Array.isArray(response.data) ? response.data : [];
      return data.filter(c => c.type === 'beneficiary');
    } catch (error) {
      console.error('Failed to fetch companies from API:', error);
      throw new Error('Failed to fetch companies');
    }
  },

  getById: async (id: number): Promise<BeneficiaryCompany | null> => {
    try {
      const response = await api.get<BeneficiaryCompany>(API_CONFIG.endpoints.companies.details(id));
      const company = response.data;
      
      if (company.type !== 'beneficiary') {
        return null;
      }

      // Try to fetch company impact metrics separately
      let impactMetrics: CompanyImpactMetric[] = [];
      try {
        const metricsResponse = await companyImpactMetricsApi.getAll();
        impactMetrics = metricsResponse.filter(metric => metric.companyId === id);
      } catch (error) {
        console.warn('Could not fetch company impact metrics:', error);
      }

      // Combine company with impact metrics
      const companyWithMetrics: BeneficiaryCompany = {
        ...company,
        impactMetrics,
      };

      return companyWithMetrics;
    } catch (error) {
      console.error('Error fetching company details:', error);
      throw new Error('Failed to fetch company details');
    }
  },

  // Resolve a company by id trying specific endpoints to detect its type
  getGenericById: async (id: number): Promise<BeneficiaryCompany | InvestorCompany | null> => {
    // Try beneficiary first
    try {
      const res = await api.get<BeneficiaryCompany>(API_CONFIG.endpoints.beneficiaryCompanies.details(id));
      if (res?.data) return res.data;
    } catch (e) {
      // ignore and try investor
    }
    try {
      const res2 = await api.get<InvestorCompany>(API_CONFIG.endpoints.investorCompanies.details(id));
      if (res2?.data) return res2.data;
    } catch (e2) {
      // ignore
    }
    return null;
  },

  getBeneficiaryPublicProfile: async (id: number): Promise<any | null> => {
    try {
      const response = await api.get(API_CONFIG.endpoints.beneficiaryCompanies.profile(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching beneficiary company public profile:', error);
      return null;
    }
  },

  getInvestorPublicProfile: async (id: number): Promise<any | null> => {
    try {
      const response = await api.get(API_CONFIG.endpoints.investorCompanies.profile(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching investor company public profile:', error);
      return null;
    }
  },

  getPublicProfile: async (id: number, type: 'beneficiary' | 'investor'): Promise<any | null> => {
    try {
      if (type === 'beneficiary') {
        return await companiesApi.getBeneficiaryPublicProfile(id);
      } else {
        return await companiesApi.getInvestorPublicProfile(id);
      }
    } catch (error) {
      console.error('Error fetching company public profile:', error);
      return null;
    }
  },
};

export const investmentsApi = {
  getAll: async (): Promise<Investment[]> => {
    try {
      const response = await api.get<Investment[]>(API_CONFIG.endpoints.investments.list);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to fetch investments from API:', error);
      throw new Error('Failed to fetch investments');
    }
  },

  getById: async (id: number): Promise<Investment | null> => {
    try {
      const response = await api.get<Investment>(API_CONFIG.endpoints.investments.details(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching investment details:', error);
      throw new Error('Failed to fetch investment details');
    }
  },

  // Get investments with project details
  getAllWithDetails: async (): Promise<InvestmentWithDetails[]> => {
    try {
      const [investments, projects, investorCompanies] = await Promise.all([
        investmentsApi.getAll(),
        projectsApi.getAll(),
        investorCompaniesApi.getAll()
      ]);

      return investments.map((investment: Investment) => {
        const project = projects.find(p => p.id === investment.projectId);
        const investorCompany = investorCompanies.find(ic => ic.id === investment.investorId);

        return {
          ...investment,
          project: project ? {
            id: project.id,
            name: project.name,
            sdgs: project.sdgs
          } : {
            id: investment.projectId,
            name: 'Projeto não encontrado',
            sdgs: []
          },
          investor: investorCompany ? {
            id: investorCompany.id,
            name: investorCompany.name,
            type: investment.investorType,
          } : undefined
        } as InvestmentWithDetails;
      });
    } catch (error) {
      console.error('Failed to fetch investments with details:', error);
      return [];
    }
  },
};

export const investorCompaniesApi = {
  getAll: async (): Promise<InvestorCompany[]> => {
    try {
      const response = await api.get<InvestorCompany[]>(API_CONFIG.endpoints.investorCompanies.list);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to fetch investor companies from API:', error);
      throw new Error('Failed to fetch investor companies');
    }
  },

  getById: async (id: number): Promise<InvestorCompany | null> => {
    try {
      const response = await api.get<InvestorCompany>(API_CONFIG.endpoints.investorCompanies.details(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching investor company details:', error);
      throw new Error('Failed to fetch investor company details');
    }
  },

  getDashboard: async (id: number): Promise<{
    stats: {
      totalInvested: number;
      activeInvestments: number;
      portfolioPerformance: number;
      impactMetrics: number;
    };
    recentInvestments: Array<{
      id: number;
      projectName: string;
      amount: number;
      date: string;
      status: 'active' | 'completed' | 'pending';
      projectId: number;
    }>;
  }> => {
    try {
      const response = await api.get<{
        stats: {
          totalInvested: number;
          activeInvestments: number;
          portfolioPerformance: number;
          impactMetrics: number;
        };
        recentInvestments: Array<{
          id: number;
          projectName: string;
          amount: number;
          date: string;
          status: 'active' | 'completed' | 'pending';
          projectId: number;
        }>;
      }>(API_CONFIG.endpoints.investorCompanies.dashboard(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching investor dashboard data:', error);
      throw new Error('Failed to fetch dashboard data');
    }
  },

  getInvestments: async (id: number): Promise<Array<{
    id: number;
    projectId: number;
    projectName: string;
    investedAmount: number;
    currentValue: number;
    returnRate: number;
    status: string;
    investedAt: string;
    durationMonths?: number;
    expectedReturn?: number;
    paymentSchedule?: string;
  }>> => {
    try {
      const response = await api.get<Array<{
        id: number;
        projectId: number;
        projectName: string;
        investedAmount: number;
        currentValue: number;
        returnRate: number;
        status: string;
        investedAt: string;
        durationMonths?: number;
        expectedReturn?: number;
        paymentSchedule?: string;
      }>>(API_CONFIG.endpoints.investorCompanies.investments(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching investor investments:', error);
      throw new Error('Failed to fetch investments');
    }
  },
};

export const projectStatisticsApi = {
  getAll: async (): Promise<ProjectStatistics[]> => {
    try {
      const response = await api.get<ProjectStatistics[]>(API_CONFIG.endpoints.projectStatistics.list);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to fetch project statistics from API:', error);
      throw new Error('Failed to fetch project statistics');
    }
  },

  getById: async (id: number): Promise<ProjectStatistics | null> => {
    try {
      const response = await api.get<ProjectStatistics>(API_CONFIG.endpoints.projectStatistics.details(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching project statistics details:', error);
      throw new Error('Failed to fetch project statistics');
    }
  },
};

export const projectImpactMetricsApi = {
  getAll: async (): Promise<ProjectImpactMetric[]> => {
    try {
      const response = await api.get<ProjectImpactMetric[]>(API_CONFIG.endpoints.projectImpactMetrics.list);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to fetch project impact metrics from API:', error);
      throw new Error('Failed to fetch project impact metrics');
    }
  },

  getById: async (id: number): Promise<ProjectImpactMetric | null> => {
    try {
      const response = await api.get<ProjectImpactMetric>(API_CONFIG.endpoints.projectImpactMetrics.details(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching project impact metrics details:', error);
      throw new Error('Failed to fetch project impact metrics');
    }
  },
};

export const companyImpactMetricsApi = {
  getAll: async (): Promise<CompanyImpactMetric[]> => {
    try {
      const response = await api.get<CompanyImpactMetric[]>(API_CONFIG.endpoints.companyImpactMetrics.list);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to fetch company impact metrics from API:', error);
      throw new Error('Failed to fetch company impact metrics');
    }
  },

  getById: async (id: number): Promise<CompanyImpactMetric | null> => {
    try {
      const response = await api.get<CompanyImpactMetric>(API_CONFIG.endpoints.companyImpactMetrics.details(id));
      return response.data;
    } catch (error) {
      console.error('Error fetching company impact metrics details:', error);
      throw new Error('Failed to fetch company impact metrics');
    }
  },
};

// Legacy API service for backward compatibility
export const apiService = {
  getRandomBeneficiaryCompany: async (): Promise<BeneficiaryCompany> => {
    const companies = await companiesApi.getAll();
      if (companies.length === 0) {
        throw new Error('No beneficiary companies found');
      }
      const randomIndex = Math.floor(Math.random() * companies.length);
      return companies[randomIndex];
  },

  // Updated to use the new investmentsApi
  getInvestments: async (type?: 'company' | 'individual'): Promise<Investment[]> => {
    const investments = await investmentsApi.getAll();
    if (!type) return investments;
    
    // Filter by investor type if specified
    return investments.filter(investment => {
      if (type === 'individual') {
        return investment.investorType === 'individual';
      } else if (type === 'company') {
        return investment.investorType === 'investor';
      }
      return true;
    });
  },

  // Get investments with project details
  getInvestmentsWithDetails: async (type?: 'company' | 'individual'): Promise<InvestmentWithDetails[]> => {
    const investments = await investmentsApi.getAllWithDetails();
    if (!type) return investments;
    
    // Filter by investor type if specified
    return investments.filter(investment => {
      if (type === 'individual') {
        return investment.investorType === 'individual';
      } else if (type === 'company') {
        return investment.investorType === 'investor';
      }
      return true;
    });
  },

  // Updated to use project statistics API
  getProjectStats: async (projectId: number) => {
    return await projectStatisticsApi.getById(projectId);
  },
};



// Registration API
export const registrationApi = {
  registerBeneficiaryCompany: async (data: {
    // Company basic info
    name: string;
    cnpj: string;
    description: string;
    foundedAt: string;
    website?: string;
    
    // Organization details
    category: string;
    region: string;
    beneficiaries?: string;
    impactDescription: string;
    
    // Impact focus
    primarySdg: string;
    secondarySdgs: string[];
    
    // Account details
    email: string;
    password: string;
    responsibleName: string;
  }) => {
    try {
      console.log('Sending registration data:', data);
      
      const response = await api.post('/beneficiary-companies/register', data);
      
      console.log('Registration successful:', response.data);
      return response.data;
    } catch (error) {
      const axiosError = error as { response?: { data?: unknown } };
      console.error('Registration failed:', axiosError.response?.data || error);
      throw error;
    }
  },

  registerInvestorCompany: async (data: {
    // Company basic info
    name: string;
    cnpj: string;
    description: string;
    foundedAt: string;
    website?: string;
    
    // Institutional details
    legalStructure: string;
    sector: string;
    phone: string;
    companyEmail: string;
    zipCode: string;
    streetAddress: string;
    city: string;
    state: string;
    country?: string;
    
    // Investment preferences
    donationAreas?: string[];
    preferredRegions?: string[];
    preferredStates?: string[];
    preferredSdgs: number[];
    preferredSectors?: string[];
    minimumDonationAmount?: number;
    maximumDonationAmount?: number;
    annualDonationBudget?: number;
    donationFrequency?: string;
    isPublicProfile?: boolean;
    profileVisibility?: string;
    
    // Account details
    email: string;
    password: string;
    responsibleName: string;
    position?: string;
    department?: string;
    responsiblePhone?: string;
  }) => {
    try {
      console.log('Sending investor registration data:', data);
      
      const response = await api.post('/investor-companies/register', data);
      
      console.log('Investor registration successful:', response.data);
      return response.data;
    } catch (error) {
      const axiosError = error as { response?: { data?: unknown } };
      console.error('Investor registration failed:', axiosError.response?.data || error);
      throw error;
    }
  }
}; 

// System settings API
export const systemSettingsApi = {
  get: async (): Promise<{ maintenanceEnabled: boolean; maintenanceMessage?: string | null; allowAdminBypass: boolean } | null> => {
    try {
      const res = await api.get<{ maintenanceEnabled: boolean; maintenanceMessage?: string | null; allowAdminBypass: boolean }>(
        API_CONFIG.endpoints.systemSettings.public
      );
      return res.data;
    } catch (e) {
      console.warn('Failed to fetch system settings', e);
      return null;
    }
  },
  update: async (data: Partial<{ maintenanceEnabled: boolean; maintenanceMessage?: string | null; allowAdminBypass: boolean }>) => {
    const res = await api.put(API_CONFIG.endpoints.systemSettings.admin, data);
    return res.data;
  },
};