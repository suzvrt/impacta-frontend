import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { InvestorDashboardSkeleton } from '../components/common';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { authService, tokenManager } from '../services/authApi';
import { investorCompaniesApi } from '../services/api';
import { InvestmentDetailsModal } from '../components/modals/InvestmentDetailsModal';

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
  paymentMethod?: 'pix' | 'credit_card' | 'bank_transfer' | 'boleto';
  maskedPayment?: string;
  transactionId?: string;
}

export const InvestorDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentInvestments, setRecentInvestments] = useState<RecentInvestment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed' | 'pending'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state
  const [showDetails, setShowDetails] = useState(false);
  const [selected, setSelected] = useState<RecentInvestment | null>(null);

  const openDetails = (inv: RecentInvestment) => {
    setSelected(inv);
    setShowDetails(true);
  };
  const closeDetails = () => {
    setShowDetails(false);
    setSelected(null);
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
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

  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      active: designSystem.badge.success,
      completed: designSystem.badge.info,
      pending: designSystem.badge.warning
    };
    return `${designSystem.badge.base} ${statusClasses[status as keyof typeof statusClasses]}`;
  };

  const filteredInvestments = useMemo(() => {
    return recentInvestments.filter((inv) => {
      const matchesStatus = statusFilter === 'all' ? true : inv.status === statusFilter;
      const matchesQuery = searchQuery.trim().length === 0 ? true : inv.projectName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [recentInvestments, statusFilter, searchQuery]);

  const exportCsv = () => {
    const headers = ['Projeto', 'Valor', 'Data', 'Status'];
    const rows = filteredInvestments.map((inv) => [inv.projectName, formatCurrency(inv.amount), formatDate(inv.date), messages.investor.status[inv.status]]);
    const csvContent = [headers, ...rows].map(r => r.join(';')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'investimentos.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return <InvestorDashboardSkeleton />;
  }

  return (
    <div className={designSystem.container}>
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
              <Button variant="outline" size="small" aria-label="Ver perfil público do investidor">
                Ver Perfil Público
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className={`${designSystem.dashboard.grid} ${designSystem.section}`}>
        <Card className={designSystem.dashboard.statCard}>
          <div className={`${designSystem.dashboard.statIcon} bg-success-100 text-success-600`} aria-hidden>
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
          <div className={`${designSystem.dashboard.statIcon} bg-primary-100 text-primary-600`} aria-hidden>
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
          <div className={`${designSystem.dashboard.statIcon} bg-accent-100 text-accent-600`} aria-hidden>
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
          <div className={`${designSystem.dashboard.statIcon} bg-warning-100 text-warning-600`} aria-hidden>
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className={designSystem.heading.h3}>
            {messages.investorCompany.portfolio.title}
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto" role="group" aria-label="Filtros do portfólio">
            <Input
              placeholder="Buscar por projeto"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Buscar por nome do projeto"
            />
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              aria-label="Filtrar por status"
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'active', label: 'Ativos' },
                { value: 'completed', label: 'Concluídos' },
                { value: 'pending', label: 'Pendentes' },
              ]}
            />
            <Button variant="outline" onClick={exportCsv} aria-label="Exportar CSV">
              Exportar CSV
            </Button>
            <Link to="/projects" className={designSystem.button.outline} aria-label="Explorar projetos">
              {messages.navbar.projects}
            </Link>
          </div>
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
                {filteredInvestments.map((investment) => (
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
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/projects/${investment.id}`}
                          className={`${designSystem.button.ghost} text-sm`}
                          aria-label={`Ver detalhes do projeto ${investment.projectName}`}
                        >
                          {messages.common.details}
                        </Link>
                        <Button
                          variant="outline"
                          size="small"
                          aria-label={`Ver detalhes do investimento ${investment.projectName}`}
                          onClick={() => openDetails(investment)}
                        >
                          Ver Detalhes
                        </Button>
                        <Button variant="outline" size="small" disabled aria-label="Baixar recibo">
                          Recibo (em breve)
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {filteredInvestments.length === 0 && (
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
        <div className={designSystem.responsive.gridThreeCol}>
          <Card className="p-6 text-center hover:shadow-brand-lg transition-all duration-200">
            <div className={`${designSystem.dashboard.statIcon} bg-primary-100 text-primary-600 mx-auto`} aria-hidden>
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
            <div className={`${designSystem.dashboard.statIcon} bg-accent-100 text-accent-600 mx-auto`} aria-hidden>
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
            <div className={`${designSystem.dashboard.statIcon} bg-success-100 text-success-600 mx-auto`} aria-hidden>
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

      {/* Details Modal */}
      <InvestmentDetailsModal
        isOpen={showDetails}
        onClose={closeDetails}
        data={selected ? {
          id: selected.id,
          projectName: selected.projectName,
          amount: selected.amount,
          date: selected.date,
          status: selected.status,
          paymentMethod: selected.paymentMethod || 'pix',
          maskedPayment: selected.maskedPayment || '•••• 1234',
          transactionId: selected.transactionId
        } : null}
      />
    </div>
  );
};