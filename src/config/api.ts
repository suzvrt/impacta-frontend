const getApiBaseUrl = (): string => {
  const backendHost = import.meta.env.VITE_BACKEND_HOST || 'localhost';
  const port = import.meta.env.VITE_BACKEND_PORT || '3000';

  if (import.meta.env.VITE_API_URL) {
    // Ensure no trailing slash
    return import.meta.env.VITE_API_URL.replace(/\/$/, '');
  }

  return `http://${backendHost}:${port}`;
};

export const API_CONFIG = {
  baseURL: getApiBaseUrl(),
  endpoints: {
    auth: {
      login: '/auth/login',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
      verify: '/auth/verify',
      me: '/auth/me',
      passwordResetRequest: '/auth/password-reset-request',
      passwordReset: '/auth/password-reset',
      changePassword: '/auth/change-password',
      register: '/auth/register',
    },
    systemSettings: {
      public: '/system-settings/public',
      admin: '/system-settings',
    },
    projects: {
      list: '/projects',
      listPublic: '/projects/public',
      listPublicRanked: '/projects/public-ranked',
      details: (id: number) => `/projects/public/${id}`,
      detailsAuth: (id: number) => `/projects/${id}`,
      reportPdf: (id: number) => `/projects/${id}/report/pdf`,
      // Updated async report endpoints (fire-and-forget)
      startReportGeneration: (id: number) => `/projects/${id}/report/start`,
      reportStatus: (id: number) => `/projects/${id}/report/status`,
      downloadReport: (id: number) => `/projects/${id}/report/download`, // Simplified - no reportId needed
      // Admin-only specific report status (kept for backward compatibility)
      specificReportStatus: (id: number, reportId: number) => `/projects/${id}/report/status/${reportId}`,
    },
    // Alias for backward compatibility
    companies: {
      list: '/beneficiary-companies',
      details: (id: number) => `/beneficiary-companies/${id}`,
      // Generic company details to detect type (investor | beneficiary)
      detailsGeneric: (id: number) => `/companies/${id}`,
    },
    // Beneficiary companies (companies that receive investments and run projects)
    beneficiaryCompanies: {
      list: '/beneficiary-companies',
      details: (id: number) => `/beneficiary-companies/${id}`,
      profile: (id: number) => `/beneficiary-companies/${id}/profile`,
      projects: (id: number) => `/beneficiary-companies/${id}/projects`,
      analytics: (id: number) => `/beneficiary-companies/${id}/analytics`,
      team: (id: number) => `/beneficiary-companies/${id}/team`,
    },
    investments: {
      list: '/investments',
      details: (id: number) => `/investments/${id}`,
      byCompany: (companyId: number) => `/investments/company/${companyId}`,
    },
    // Investor companies (companies that make investments)
    investorCompanies: {
      list: '/investor-companies',
      details: (id: number) => `/investor-companies/${id}`,
      profile: (id: number) => `/investor-companies/${id}/profile`,
      dashboard: (id: number) => `/investor-companies/${id}/dashboard`,
      portfolio: (id: number) => `/investor-companies/${id}/portfolio`,
      analytics: (id: number) => `/investor-companies/${id}/analytics`,
      team: (id: number) => `/investor-companies/${id}/team`,
      investments: (id: number) => `/investor-companies/${id}/investments`,
    },
    projectStatistics: {
      list: '/project-statistics',
      details: (id: number) => `/project-statistics/${id}`,
    },
    projectImpactMetrics: {
      list: '/project-impact-metrics',
      details: (id: number) => `/project-impact-metrics/${id}`,
    },
    companyImpactMetrics: {
      list: '/company-impact-metrics',
      details: (id: number) => `/company-impact-metrics/${id}`,
    },
  },
} as const; 