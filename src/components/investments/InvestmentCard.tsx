import type { InvestmentWithDetails } from '../../interfaces/Investment';
import { messages } from '../../i18n/messages';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { designSystem } from '../../styles/components';
import { SDGBadge } from '../sdg/SDGBadge';

interface Props {
  investment: InvestmentWithDetails;
}

export const InvestmentCard = ({ investment }: Props) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusVariant = (status: InvestmentWithDetails['status']): 'success' | 'info' | 'warning' => {
    switch (status) {
      case 'active': return 'success';
      case 'completed': return 'info';
      case 'pending': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Card interactive className="border border-primary-100">
      <div className="flex justify-between items-start mb-4">
        <Link 
          to={`/projects/${investment.projectId}`}
          className="text-xl font-semibold text-primary-900 hover:text-primary-500 transition-colors"
        >
          {investment.project.name}
        </Link>
        {investment.project.sdgs && investment.project.sdgs.length > 0 && (
          <SDGBadge sdg={Number(investment.project.sdgs[0])} size="sm" />
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-primary-900/60">{messages.investor.investmentDetails.invested}</p>
          <p className="font-semibold text-primary-900">{formatCurrency(investment.investedAmount)}</p>
        </div>
        <div>
          <p className="text-sm text-primary-900/60">{messages.investor.investmentDetails.currentValue}</p>
          <p className="font-semibold text-primary-500">{formatCurrency(investment.currentValue)}</p>
        </div>
        <div>
          <p className="text-sm text-primary-900/60">{messages.investor.investmentDetails.returnRate}</p>
          <p className="font-semibold text-primary-900">{investment.returnRate}%</p>
        </div>
        <div>
          <p className="text-sm text-primary-900/60">{messages.investor.investmentDetails.investedAt}</p>
          <p className="font-semibold text-primary-900">{formatDate(investment.investedAt)}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <Badge variant={getStatusVariant(investment.status)}>
          {messages.investor.status[investment.status]}
        </Badge>
        <Link
          to={`/projects/${investment.projectId}`}
          className={`${designSystem.nav.link} text-sm`}
        >
          {messages.common.details} →
        </Link>
      </div>
    </Card>
  );
}; 