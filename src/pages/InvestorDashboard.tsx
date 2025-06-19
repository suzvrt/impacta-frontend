import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { authService, tokenManager } from '../services/authApi';
import { investorCompaniesApi } from '../services/api';

interface DashboardStats {
  totalInvested: number;
  activeInvestments: number;
  portfolioPerformance: number;
  impactMetrics: number;
}

interface RecentInvestment {
  id: number;
  projectName: string;
  amount: number;
  date: string;
  status: 'active' | 'completed' | 'pending';
}

export const InvestorDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentInvestments, setRecentInvestments] = useState<RecentInvestment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Check if user is authenticated and is an investor company
        if (!authService.isAuthenticated()) {
          setIsLoading(false);
          return;
        }

        const userData = tokenManager.getUserData();
        if (!userData || userData.role !== 'investor_company' || !userData.companyId) {
          setIsLoading(false);
          return;
        }
        
        setUser(userData);

        // Fetch real dashboard data from API
        const dashboardData = await investorCompaniesApi.getDashboard(userData.companyId);
        
        setStats(dashboardData.stats);
        setRecentInvestments(dashboardData.recentInvestments);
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
      pending: designSystem.badge.warning
    };
    
    return `${designSystem.badge.base} ${statusClasses[status as keyof typeof statusClasses]}`;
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
      label: 'Explorar Projetos',
      onClick: () => navigate('/projects'),
      variant: 'primary' as const,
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
              {messages.investorCompany.dashboard.title}
            </h1>
            <p className={designSystem.heading.subtitle}>
              {messages.investorCompany.subtitle}
            </p>
          </div>
          {user?.companyId && (
            <Link to={`/companies/investor/${user.companyId}`}>
              <Button variant="outline" size="small">
                Ver Perfil Público
              </Button>
            </Link>
          )}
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
            {stats ? formatCurrency(stats.totalInvested) : '-'}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.investorCompany.dashboard.totalInvested}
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
            {messages.investorCompany.dashboard.activeInvestments}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-accent-100 text-accent-600`}>
            <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
            </svg>
          </div>
          <div className={designSystem.dashboard.statValue}>
            {stats ? `${stats.portfolioPerformance}%` : '-'}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.investorCompany.dashboard.portfolioPerformance}
          </div>
        </Card>

        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-warning-100 text-warning-600`}>
            <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
          <div className={designSystem.dashboard.statValue}>
            {stats ? stats.impactMetrics.toLocaleString('pt-BR') : '-'}
          </div>
          <div className={designSystem.dashboard.statLabel}>
            {messages.investorCompany.dashboard.impactMetrics}
          </div>
        </Card>
      </div>

      {/* Recent Investments */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={designSystem.heading.h3}>
            {messages.investorCompany.portfolio.title}
          </h2>
          <Link to="/projects" className={designSystem.button.outline}>
            {messages.navbar.projects}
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
                      {formatCurrency(investment.amount)}
                    </td>
                    <td className={designSystem.table.cell}>
                      {formatDate(investment.date)}
                    </td>
                    <td className={designSystem.table.cell}>
                      <span className={getStatusBadge(investment.status)}>
                        {messages.investor.status[investment.status]}
                      </span>
                    </td>
                    <td className={designSystem.table.cell}>
                      <Link
                        to={`/projects/${investment.id}`}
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
              {messages.investor.noInvestments}
            </div>
            <Link to="/projects" className={designSystem.button.primary}>
              {messages.investor.startInvesting}
            </Link>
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
              {messages.navbar.projects}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.landing.hero.subtitle}
            </p>
            <Link to="/projects" className={designSystem.button.outline}>
              {messages.common.explore}
            </Link>
          </Card>

          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className={`${designSystem.dashboard.statIcon} bg-accent-100 text-accent-600 mx-auto`}>
              <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.investorCompany.portfolio.title}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              {messages.investorCompany.portfolio.subtitle}
            </p>
            <Button variant="outline" disabled>
              {messages.common.comingSoon}
            </Button>
          </Card>

          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className={`${designSystem.dashboard.statIcon} bg-success-100 text-success-600 mx-auto`}>
              <svg className={designSystem.icon.lg} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className={`${designSystem.heading.h4} mb-2`}>
              {messages.investorCompany.dashboard.impactMetrics}
            </h3>
            <p className={`${designSystem.heading.caption} mb-4`}>
              Monitor your social impact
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