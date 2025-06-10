import type { ProjectStatistics } from '../../interfaces/Project';
import { messages } from '../../i18n/messages';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { designSystem } from '../../styles/components';

interface Props {
  stats: ProjectStatistics;
}

export const ProjectStatsCard = ({ stats }: Props) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR').format(value);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card size="sm">
        <p className={designSystem.heading.caption}>{messages.company.projectStats.totalInvestors}</p>
        <p className={`text-xl sm:text-2xl font-bold ${designSystem.heading.h2}`}>{formatNumber(stats.totalInvestors)}</p>
      </Card>

      <Card size="sm">
        <p className={designSystem.heading.caption}>{messages.company.projectStats.totalRaised}</p>
        <p className={`text-xl sm:text-2xl font-bold ${designSystem.heading.h2} break-words`}>{formatCurrency(stats.totalRaised)}</p>
        <div className="mt-2">
          <Progress 
            value={stats.progress} 
            size="sm"
            showText={false}
          />
          <p className={`${designSystem.heading.caption} mt-1 break-words`}>
            {messages.company.projectStats.targetAmount}: {formatCurrency(stats.targetAmount)}
          </p>
        </div>
      </Card>

      <Card size="sm">
        <p className={designSystem.heading.caption}>{messages.company.projectStats.averageInvestment}</p>
        <p className={`text-xl sm:text-2xl font-bold ${designSystem.heading.h2} break-words`}>{formatCurrency(stats.averageInvestment)}</p>
      </Card>

      <Card size="sm">
        <p className={designSystem.heading.caption}>{messages.company.projectStats.lastMonthInvestments}</p>
        <p className={`text-xl sm:text-2xl font-bold ${designSystem.heading.h2} break-words`}>{formatCurrency(stats.lastMonthInvestments)}</p>
      </Card>
    </div>
  );
}; 