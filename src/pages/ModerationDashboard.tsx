import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/ui/PageLayout';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { designSystem } from '../styles/components';
import { messages } from '../i18n/messages';
import { moderationApi, ModerationStats, ModeratorWorkload } from '../services/moderationApi';
import { PageLoader } from '../components/common/PageLoader';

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

const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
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
    yellow: 'bg-amber-100 text-amber-600',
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
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      )}
    </div>
  );
};

export const ModerationDashboard = () => {
  const [stats, setStats] = useState<ModerationStats | null>(null);
  const [workload, setWorkload] = useState<ModeratorWorkload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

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
      <PageLoader 
        message={messages.common.loading}
        variant="page"
        size="lg"
      />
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
        {/* Header with Navigation */}
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-4">
            {/* Home Button */}
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <HomeIcon />
              <span>Página Inicial</span>
            </Button>
          </div>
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

            {/* Additional Stats */}
            {stats.overdueProjects > 0 && (
              <StatCard
                title="Projetos em Atraso"
                value={stats.overdueProjects}
                icon={<ExclamationIcon />}
                color="orange"
                description="Passaram do prazo de revisão"
              />
            )}
            
            {stats.avgReviewTimeHours && (
              <StatCard
                title="Tempo Médio de Revisão"
                value={formatHours(stats.avgReviewTimeHours)}
                icon={<TrendingUpIcon />}
                color="purple"
                description="Últimos 30 dias"
              />
            )}
          </div>
        )}

        {/* Moderator Workload */}
        {workload.length > 0 && (
          <div className={designSystem.moderation.workloadCard}>
            <h2 className={`${designSystem.heading.h3} text-divino-500`}>
              {messages.moderation.workload.title}
            </h2>
            <div className="space-y-4 mt-6">
              {workload.map((moderator) => (
                <div 
                  key={moderator.moderatorId} 
                  className="p-4 border border-divino-500/20 rounded-xl hover:bg-divino-500/5 transition-colors duration-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-divino-500">{moderator.moderatorName}</h3>
                      <p className="text-sm text-gray-600">ID: {moderator.moderatorId}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      moderator.overdueProjects > 0 
                        ? 'bg-red-100 text-red-800' 
                        : moderator.activeReviews > 5 
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-green-100 text-green-800'
                    }`}>
                      {moderator.overdueProjects > 0 
                        ? 'Com Atraso' 
                        : moderator.activeReviews > 5 
                          ? 'Sobrecarregado'
                          : 'Normal'
                      }
                    </div>
                  </div>
                  
                  <div className={`${designSystem.responsive.gridTwoCol} mb-6`}>
                    <div>
                      <div className="text-gray-600">{messages.moderation.fields.activeReviews}</div>
                      <div className="font-semibold text-divino-500">{moderator.activeReviews}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">{messages.moderation.fields.overdue_}</div>
                      <div className={`font-semibold ${moderator.overdueProjects > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {moderator.overdueProjects}
                      </div>
                    </div>
                  </div>
                  
                  <div className={`${designSystem.responsive.gridTwoCol} mb-6`}>
                    <div>
                      <div className="text-gray-600">{messages.moderation.fields.punctuality}</div>
                      <div className="font-semibold text-divino-500">{formatPercentage(moderator.onTimePercentage)}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">{messages.moderation.fields.avgTime}</div>
                      <div className="font-semibold text-divino-500">{formatHours(moderator.avgReviewTimeHours || 0)}</div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4 text-sm mt-4">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">{moderator.totalApproved} aprovados</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-gray-600">{moderator.totalRejected} rejeitados</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className={designSystem.moderation.filterPanel}>
          <h2 className={`${designSystem.heading.h3} text-divino-500`}>{messages.moderation.fields.quickActions}</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/moderation/queue" className="group">
              <div className="p-4 border border-divino-500/20 rounded-xl hover:bg-divino-500/5 transition-colors duration-200">
                <h3 className="font-semibold text-divino-500 group-hover:text-divino-500/80">
                  Fila de Moderação
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Revisar projetos aguardando aprovação
                </p>
              </div>
            </Link>
            <Link to="/moderation/analytics" className="group">
              <div className="p-4 border border-divino-500/20 rounded-xl hover:bg-divino-500/5 transition-colors duration-200">
                <h3 className="font-semibold text-divino-500 group-hover:text-divino-500/80">
                  Relatórios
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Métricas e análises de desempenho
                </p>
              </div>
            </Link>
            <Link to="/moderation/settings" className="group">
              <div className="p-4 border border-divino-500/20 rounded-xl hover:bg-divino-500/5 transition-colors duration-200">
                <h3 className="font-semibold text-divino-500 group-hover:text-divino-500/80">
                  Configurações
                </h3>
                <p className="text-sm text-gray-600 mt-1">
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