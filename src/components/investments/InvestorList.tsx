import { useState } from 'react';
import type { Investment } from '../../interfaces/Investment';
import type { ProjectInvestment } from '../../interfaces/Project';
import { messages } from '../../i18n/messages';
import { Link } from 'react-router-dom';

interface Props {
  investments: (Investment | ProjectInvestment)[] | undefined;
}

type FilterStatus = 'all' | 'active' | 'pending';

export const InvestorList = ({ investments = [] }: Props) => {
  const [filter, setFilter] = useState<FilterStatus>('all');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const filteredInvestments = investments
    .filter(investment => {
      if (filter === 'all') return true;
      return investment.status === filter;
    });

  if (investments.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">{messages.company.investorList.noInvestors}</p>
        <div className="flex justify-center gap-4">
          <Link
            to="/about"
            className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            {messages.navbar.startProject}
          </Link>
          <Link
            to="/invest"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {messages.projectDetails.supportProject}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex gap-2">
          {(['all', 'active', 'pending'] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {messages.company.investorList.filters[status]}
            </button>
          ))}
        </div>
        <div className="flex gap-4">
          <Link
            to="/about"
            className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            {messages.navbar.startProject}
          </Link>
          <Link
            to="/invest"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {messages.projectDetails.supportProject}
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {messages.investor.investmentDetails.investedAt}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {messages.investor.investmentDetails.invested}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {messages.investor.investmentDetails.currentValue}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {messages.investor.investmentDetails.status}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredInvestments.map((investment) => (
              <tr key={investment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatDate(investment.investedAt)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatCurrency(investment.investedAmount)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatCurrency(investment.currentValue)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    investment.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : investment.status === 'completed'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {messages.investor.status[investment.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}; 