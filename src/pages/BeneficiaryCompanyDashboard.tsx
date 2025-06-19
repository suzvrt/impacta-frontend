import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { authService, tokenManager } from '../services/authApi';
import { API_CONFIG } from '../config/api';
import { api } from '../services/api';

interface DashboardStats {
  totalReceived: number;
  activeInvestments: number;
  totalInvestorCompanies: number;
  activeProjects: number;
}

interface RecentInvestment {
  id: number;
  projectName: string;
  amount: number;
  date: string;
  status: 'active' | 'completed' | 'pending';
  investorCompanyName: string;
  projectId: number;
}

interface ProjectSummary {
  id: number;
  name: string;
  status: 'active' | 'completed' | 'draft';
  totalReceived: number;
  targetAmount: number;
  investorCount: number;
}

export const BeneficiaryCompanyDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentInvestments, setRecentInvestments] = useState<RecentInvestment[]>([]);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Check if user is authenticated and is a beneficiary company
        if (!authService.isAuthenticated()) {
          setIsLoading(false);
          return;
        }

        const user = tokenManager.getUserData();
        if (!user || user.role !== 'company' || !user.companyId) {
          setIsLoading(false);
          return;
        }

        // Fetch dashboard analytics data
        const analyticsResponse = await api.get<{
          stats: DashboardStats;
          recentInvestments: RecentInvestment[];
        }>(API_CONFIG.endpoints.beneficiaryCompanies.analytics(user.companyId));
        
        if (analyticsResponse?.data) {
          setStats(analyticsResponse.data.stats);
          setRecentInvestments(analyticsResponse.data.recentInvestments || []);
        }

        // Fetch company projects
        const projectsResponse = await api.get<ProjectSummary[]>(
          API_CONFIG.endpoints.beneficiaryCompanies.projects(user.companyId)
        );
        
        if (projectsResponse?.data) {
          setProjects(projectsResponse.data);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      active: designSystem.badge.success,
      completed: designSystem.badge.info,
      pending: designSystem.badge.warning,
      draft: designSystem.badge.secondary
    };
    
    return `${designSystem.badge.base} ${statusClasses[status as keyof typeof statusClasses]}`;
  };

  const calculateProgress = (received: number, target: number) => {
    return target > 0 ? Math.min((received / target) * 100, 100) : 0;
  };

  if (isLoading) {
    return (
      <div className={designSystem.loading}>
        <LoadingSpinner />
      </div>
    );
  }

  // Navigation actions for the header
  const navigationActions = [
    {
      label: 'Criar Projeto',
      onClick: () => navigate('/projects/new'),
      variant: 'primary' as const,
    },
    {
      label: 'Meus Rascunhos',
      onClick: () => navigate('/projects/drafts'),
      variant: 'outline' as const,
    },
  ];

  return (
    <div className={designSystem.container}>
      {/* Navigation Header */}
      <NavigationHeader
        showBack={true}
        actions={navigationActions}
      />

      {/* Header */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className={designSystem.heading.h1}>
              {messages.beneficiaryCompany.title}
            </h1>
            <p className={designSystem.heading.subtitle}>
              {messages.beneficiaryCompany.subtitle}
            </p>
          </div>
          <Link to={`/companies/beneficiary/${tokenManager.getUserData()?.companyId}`}>
            <Button variant="outline" size="small">
              Ver Perfil Público
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={`${designSystem.dashboard.grid} ${designSystem.section}`}>
        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-success-100 text-success-600`}>
            <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
            </svg>
          </div>
          <div className={designSystem.dashboard.statValue}>
            {stats ? formatCurrency(stats.totalReceived) : '-'}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.investments.totalReceived}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-primary-100 text-primary-600`}>
            <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className={designSystem.dashboard.statValue}>
            {stats?.activeInvestments || 0}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.projectStats.activeInvestments}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-accent-100 text-accent-600`}>
            <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className={designSystem.dashboard.statValue}>
            {stats?.totalInvestorCompanies || 0}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.investments.totalInvestorCompanies}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-warning-100 text-warning-600`}>
            <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
          <div className={designSystem.dashboard.statValue}>
            {stats?.activeProjects || 0}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.projectList.active}
          </div>
        </Card>
      </div>

      {/* Projects Overview */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={designSystem.heading.h3}>
            {messages.beneficiaryCompany.projectList.title}
          </h2>
          <Link to="/my-drafts" className={designSystem.button.outline}>
            {messages.drafts.title}
          </Link>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={designSystem.table.header}>
                <tr>
                  <th className={designSystem.table.headerCell}>
                    {messages.common.project}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.beneficiaryCompany.projectStats.totalRaised}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.beneficiaryCompany.projectStats.progress}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.beneficiaryCompany.projectStats.investorCompanies}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.beneficiaryCompany.status}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.common.actions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className={designSystem.table.row}>
                    <td className={designSystem.table.cell}>
                      <div className="font-medium text-primary-900">
                        {project.name}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="font-semibold text-success-600">
                        {formatCurrency(project.totalReceived)}
                      </div>
                      <div className="text-sm text-secondary-600">
                        {messages.common.of} {formatCurrency(project.targetAmount)}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-primary-100 rounded-full h-2">
                          <div 
                            className="bg-success-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${calculateProgress(project.totalReceived, project.targetAmount)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">
                          {Math.round(calculateProgress(project.totalReceived, project.targetAmount))}%
                        </span>
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      {project.investorCount}
                    </td>
                    <td className={designSystem.table.cell}>
                      <span className={getStatusBadge(project.status)}>
                        {project.status === 'active' ? messages.beneficiaryCompany.projectList.active :
                         project.status === 'completed' ? messages.beneficiaryCompany.projectList.completed :
                         messages.beneficiaryCompany.projectList.draft}
                      </span>
                    </td>
                    <td className={designSystem.table.cell}>
                      <Link
                        to={`/projects/${project.id}`}
                        className={`${designSystem.button.ghost} text-sm`}
                      >
                        {messages.common.details}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {projects.length === 0 && (
          <Card className="text-center py-12">
            <div className="text-secondary-500 mb-4">
              {messages.beneficiaryCompany.noProjects}
            </div>
            <Link to="/project-registration" className={designSystem.button.primary}>
              {messages.beneficiaryCompany.createProject}
            </Link>
          </Card>
        )}
      </div>

      {/* Recent Investments */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={designSystem.heading.h3}>
            {messages.beneficiaryCompany.investments.title}
          </h2>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={designSystem.table.header}>
                <tr>
                  <th className={designSystem.table.headerCell}>
                    {messages.common.project}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.beneficiaryCompany.investments.investorCompany}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.investor.investmentDetails.invested}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.investor.investmentDetails.investedAt}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.investor.investmentDetails.status}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.common.actions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentInvestments.map((investment) => (
                  <tr key={investment.id} className={designSystem.table.row}>
                    <td className={designSystem.table.cell}>
                      <div className="font-medium text-primary-900">
                        {investment.projectName}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="font-medium text-secondary-900">
                        {investment.investorCompanyName}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <span className="font-semibold text-success-600">
                        {formatCurrency(investment.amount)}
                      </span>
                    </td>
                    <td className={designSystem.table.cell}>
                      {formatDate(investment.date)}
                    </td>
                    <td className={designSystem.table.cell}>
                      <span className={getStatusBadge(investment.status)}>
                        {investment.status === 'active' ? messages.investor.status.active :
                         investment.status === 'completed' ? messages.investor.status.completed :
                         messages.investor.status.pending}
                      </span>
                    </td>
                    <td className={designSystem.table.cell}>
                      <Link
                        to={`/projects/${investment.projectId}`}
                        className={`${designSystem.button.ghost} text-sm`}
                      >
                        {messages.common.details}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {recentInvestments.length === 0 && (
          <Card className="text-center py-12">
            <div className="text-secondary-500 mb-4">
              {messages.beneficiaryCompany.investments.noInvestments}
            </div>
            <p className="text-sm text-secondary-600">
              {messages.beneficiaryCompany.investments.adjustFilters}
            </p>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <div className={designSystem.section}>
        <h2 className={`${designSystem.heading.h3} mb-6`}>
          {messages.common.actions}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className={`${designSystem.dashboard.statIcon} bg-primary-100 text-primary-600 mx-auto`}>
              <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.beneficiaryCompany.createProject}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.landing.hero.registerProject}
            </p>
            <Link to="/project-registration" className={designSystem.button.primary}>
              {messages.landing.hero.registerProject}
            </Link>
          </Card>

          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className={`${designSystem.dashboard.statIcon} bg-accent-100 text-accent-600 mx-auto`}>
              <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.drafts.title}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.drafts.manage}
            </p>
            <Link to="/my-drafts" className={designSystem.button.outline}>
              {messages.drafts.actions.continueEditing}
            </Link>
          </Card>

          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className={`${designSystem.dashboard.statIcon} bg-success-100 text-success-600 mx-auto`}>
              <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.beneficiaryCompany.investorList.title}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.beneficiaryCompany.investments.subtitle}
            </p>
            <Button variant="outline" disabled>
              {messages.common.comingSoon}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}; 