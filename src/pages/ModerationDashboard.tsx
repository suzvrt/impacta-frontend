import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../components/ui/PageLayout';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Alert } from '../components/ui/Alert';
import { designSystem } from '../styles/components';
import { messages } from '../i18n/messages';
import { moderationApi, ModerationStats, ModeratorWorkload } from '../services/moderationApi';

// Icons (you can replace with actual icon library)
const ClockIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UsersIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const XIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ExclamationIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange';
  description?: string;
}

const StatCard = ({ title, value, icon, color, description }: StatCardProps) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    red: 'bg-red-100 text-red-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600'
  };

  return (
    <div className={designSystem.dashboard.statCard}>
      <div className={`${designSystem.dashboard.statIcon} ${colorClasses[color]}`}>
        {icon}
      </div>
      <div className={designSystem.dashboard.statValue}>
        {value}
      </div>
      <div className={designSystem.dashboard.statLabel}>
        {title}
      </div>
      {description && (
        <p className="text-xs text-secondary-500 mt-1">{description}</p>
      )}
    </div>
  );
};

export const ModerationDashboard = () => {
  const [stats, setStats] = useState<ModerationStats | null>(null);
  const [workload, setWorkload] = useState<ModeratorWorkload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [statsData, workloadData] = await Promise.all([
        moderationApi.getModerationStats(),
        moderationApi.getModeratorWorkload()
      ]);
      setStats(statsData);
      setWorkload(workloadData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError(messages.moderation.errors.loadFailed);
    } finally {
      setLoading(false);
    }
  };

  const formatHours = (hours: number) => {
    if (hours < 1) return `${Math.round(hours * 60)}min`;
    if (hours < 24) return `${Math.round(hours)}h`;
    return `${Math.round(hours / 24)}d`;
  };

  const formatPercentage = (value: number) => {
    return `${Math.round(value)}%`;
  };

  if (loading) {
    return (
      <PageLayout title={messages.moderation.dashboard.title}>
        <div className={designSystem.loading}>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-primary-700">{messages.common.loading}</p>
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout title={messages.moderation.dashboard.title}>
        <Alert 
          variant="error" 
          title={messages.common.error}
        >
          {error}
        </Alert>
        <div className="mt-4">
          <Button onClick={loadDashboardData}>
            {messages.common.tryAgain}
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout 
      title={messages.moderation.dashboard.title}
      subtitle={messages.moderation.dashboard.subtitle}
    >
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div></div>
          <div className="flex space-x-4">
            <Link to="/moderation/queue">
              <Button variant="primary">
                {messages.moderation.queue.title}
              </Button>
            </Link>
            <Button variant="outline" onClick={loadDashboardData}>
              Atualizar
            </Button>
          </div>
        </div>

        {/* Statistics Grid */}
        {stats && (
          <div className={designSystem.dashboard.grid}>
            <StatCard
              title={messages.moderation.dashboard.stats.totalPending}
              value={stats.totalPending}
              icon={<ClockIcon />}
              color="blue"
              description="Aguardando atribuição"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.underReview}
              value={stats.totalUnderReview}
              icon={<UsersIcon />}
              color="yellow"
              description="Em processo de revisão"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.approved}
              value={stats.totalApproved}
              icon={<CheckIcon />}
              color="green"
              description="Últimos 30 dias"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.rejected}
              value={stats.totalRejected}
              icon={<XIcon />}
              color="red"
              description="Últimos 30 dias"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.overdue}
              value={stats.overdueProjects}
              icon={<ExclamationIcon />}
              color="red"
              description="Projetos com prazo vencido"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.highPriority}
              value={stats.highPriorityProjects}
              icon={<TrendingUpIcon />}
              color="orange"
              description="Prioridade alta/urgente"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.avgReviewTime}
              value={formatHours(stats.avgReviewTimeHours || 0)}
              icon={<ClockIcon />}
              color="purple"
              description="Tempo médio de revisão"
            />
            <StatCard
              title={messages.moderation.dashboard.stats.approvalRate}
              value={formatPercentage(
                stats.totalApproved && stats.totalRejected 
                  ? (stats.totalApproved / (stats.totalApproved + stats.totalRejected)) * 100
                  : 0
              )}
              icon={<TrendingUpIcon />}
              color="green"
              description="Taxa de aprovação"
            />
          </div>
        )}

        {/* Moderator Workload */}
        {workload.length > 0 && (
          <div className={designSystem.dashboard.chartContainer}>
            <h2 className={designSystem.heading.h3}>
              {messages.moderation.workload.title}
            </h2>
            <div className="mt-6 space-y-4">
              {workload.map((moderator) => (
                <div key={moderator.moderatorId} className={designSystem.moderation.workloadCard}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-primary-900">
                        {moderator.moderatorName}
                      </h3>
                      <Badge variant="secondary" className="mt-1">
                        {moderator.role}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-900">
                        {moderator.totalAssignedProjects}
                      </div>
                      <div className="text-sm text-secondary-600">
                        projetos atribuídos
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-secondary-600">{messages.moderation.fields.activeReviews}</div>
                      <div className="font-semibold">{moderator.activeReviews}</div>
                    </div>
                    <div>
                      <div className="text-secondary-600">{messages.moderation.fields.overdue_}</div>
                      <div className={`font-semibold ${moderator.overdueProjects > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {moderator.overdueProjects}
                      </div>
                    </div>
                    <div>
                      <div className="text-secondary-600">{messages.moderation.fields.punctuality}</div>
                      <div className="font-semibold">{formatPercentage(moderator.onTimePercentage)}</div>
                    </div>
                    <div>
                      <div className="text-secondary-600">{messages.moderation.fields.avgTime}</div>
                      <div className="font-semibold">{formatHours(moderator.avgReviewTimeHours || 0)}</div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>{moderator.totalApproved} aprovados</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span>{moderator.totalRejected} rejeitados</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className={designSystem.dashboard.chartContainer}>
                        <h2 className={designSystem.heading.h3}>{messages.moderation.fields.quickActions}</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/moderation/queue" className="group">
              <div className="p-4 border border-primary-200 rounded-xl hover:bg-primary-50 transition-colors duration-200">
                <h3 className="font-semibold text-primary-900 group-hover:text-primary-700">
                  Fila de Moderação
                </h3>
                <p className="text-sm text-secondary-600 mt-1">
                  Revisar projetos aguardando aprovação
                </p>
              </div>
            </Link>
            <Link to="/moderation/analytics" className="group">
              <div className="p-4 border border-primary-200 rounded-xl hover:bg-primary-50 transition-colors duration-200">
                <h3 className="font-semibold text-primary-900 group-hover:text-primary-700">
                  Relatórios
                </h3>
                <p className="text-sm text-secondary-600 mt-1">
                  Métricas e análises de desempenho
                </p>
              </div>
            </Link>
            <Link to="/moderation/settings" className="group">
              <div className="p-4 border border-primary-200 rounded-xl hover:bg-primary-50 transition-colors duration-200">
                <h3 className="font-semibold text-primary-900 group-hover:text-primary-700">
                  Configurações
                </h3>
                <p className="text-sm text-secondary-600 mt-1">
                  Gerenciar regras e moderadores
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}; 