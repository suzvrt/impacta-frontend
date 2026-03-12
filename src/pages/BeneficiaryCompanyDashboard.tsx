import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { BeneficiaryDashboardSkeleton } from '../components/common';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { authService, tokenManager } from '../services/authApi';
import { API_CONFIG } from '../config/api';
import { api } from '../services/api';
import { Icon } from '../components/ui/Icon';
import { 
  BanknotesIcon,
  ListBulletIcon,
  UserGroupIcon,
  RocketLaunchIcon,
  PlusCircleIcon,
  PencilSquareIcon
} from '@heroicons/react/24/solid';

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

  const renderStatusBadge = (status: 'active' | 'completed' | 'pending' | 'draft') => {
    const variant =
      status === 'active' ? 'success' :
      status === 'completed' ? 'info' :
      status === 'pending' ? 'warning' : 'secondary';
    return (
      <Badge variant={variant as any} size="sm">
        {status === 'active' ? messages.beneficiaryCompany.projectList.active :
          status === 'completed' ? messages.beneficiaryCompany.projectList.completed :
          status === 'pending' ? messages.investor.status.pending :
          messages.beneficiaryCompany.projectList.draft}
      </Badge>
    );
  };

  const calculateProgress = (received: number, target: number) => {
    return target > 0 ? Math.min((received / target) * 100, 100) : 0;
  };

  if (isLoading) {
    return <BeneficiaryDashboardSkeleton />;
  }

  return (
    <div className={designSystem.container}>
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
            <Button variant="outline" size="small">Ver Perfil Público</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={`${designSystem.dashboard.grid} ${designSystem.section}`}>
        <Card className={designSystem.dashboard.statCard}>
          <Icon size="2xl" variant="success" ariaLabel="Investimentos recebidos">
            <BanknotesIcon className="w-full h-full" />
          </Icon>
          <div className={designSystem.dashboard.statValue}>
            {stats ? formatCurrency(stats.totalReceived) : '-'}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.investments.totalReceived}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <Icon size="2xl" variant="primary" ariaLabel="Investimentos ativos">
            <ListBulletIcon className="w-full h-full" />
          </Icon>
          <div className={designSystem.dashboard.statValue}>
            {stats?.activeInvestments || 0}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.projectStats.activeInvestments}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <Icon size="2xl" variant="accent" ariaLabel="Total de investidores">
            <UserGroupIcon className="w-full h-full" />
          </Icon>
          <div className={designSystem.dashboard.statValue}>
            {stats?.totalInvestorCompanies || 0}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.beneficiaryCompany.investments.totalInvestorCompanies}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <Icon size="2xl" variant="warning" ariaLabel="Projetos ativos">
            <RocketLaunchIcon className="w-full h-full" />
          </Icon>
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

        <div className={designSystem.table.container}>
          <div className="overflow-x-auto">
            <table className={designSystem.table.table}>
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
              <tbody className={designSystem.table.body}>
                {projects.map((project) => (
                  <tr key={project.id} className={designSystem.table.row}>
                    <td className={designSystem.table.cell}>
                      <div className="font-medium text-impacta-700">
                        {project.name}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="font-semibold text-green-600">
                        {formatCurrency(project.totalReceived)}
                      </div>
                      <div className="text-sm text-impacta-500/70">
                        {messages.common.of} {formatCurrency(project.targetAmount)}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="flex items-center gap-3">
                        <div className="w-32">
                          <Progress
                            value={calculateProgress(project.totalReceived, project.targetAmount)}
                            size="sm"
                            showText={false}
                          />
                        </div>
                        <span className={designSystem.progress.text}>
                          {Math.round(calculateProgress(project.totalReceived, project.targetAmount))}%
                        </span>
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      {project.investorCount}
                    </td>
                    <td className={designSystem.table.cell}>
                      {renderStatusBadge(project.status)}
                    </td>
                    <td className={designSystem.table.cell}>
                      <Link to={`/projects/${project.id}`}>
                        <Button variant="ghost" size="small">{messages.common.details}</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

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

        <div className={designSystem.table.container}>
          <div className="overflow-x-auto">
            <table className={designSystem.table.table}>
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
              <tbody className={designSystem.table.body}>
                {recentInvestments.map((investment) => (
                  <tr key={investment.id} className={designSystem.table.row}>
                    <td className={designSystem.table.cell}>
                      <div className="font-medium text-impacta-700">
                        {investment.projectName}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="font-medium text-impacta-700">
                        {investment.investorCompanyName}
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <span className="font-semibold text-green-600">
                        {formatCurrency(investment.amount)}
                      </span>
                    </td>
                    <td className={designSystem.table.cell}>
                      {formatDate(investment.date)}
                    </td>
                    <td className={designSystem.table.cell}>
                      {renderStatusBadge(investment.status)}
                    </td>
                    <td className={designSystem.table.cell}>
                      <Link to={`/projects/${investment.projectId}`}>
                        <Button variant="ghost" size="small">{messages.common.details}</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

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
            <div className="mx-auto mb-2">
              <Icon size="2xl" variant="primary" ariaLabel={messages.beneficiaryCompany.createProject}>
                <PlusCircleIcon className="w-full h-full" />
              </Icon>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.beneficiaryCompany.createProject}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.landing.hero.registerProject}
            </p>
            <Link to="/project-registration">
              <Button variant="primary">{messages.landing.hero.registerProject}</Button>
            </Link>
          </Card>

          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className="mx-auto mb-2">
              <Icon size="2xl" variant="accent" ariaLabel={messages.drafts.title}>
                <PencilSquareIcon className="w-full h-full" />
              </Icon>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.drafts.title}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.drafts.manage}
            </p>
            <Link to="/my-drafts">
              <Button variant="outline">{messages.drafts.actions.continueEditing}</Button>
            </Link>
          </Card>

          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className="mx-auto mb-2">
              <Icon size="2xl" variant="success" ariaLabel={messages.beneficiaryCompany.investorList.title}>
                <UserGroupIcon className="w-full h-full" />
              </Icon>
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