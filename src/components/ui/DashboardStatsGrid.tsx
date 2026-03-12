import React from 'react';
import { Card } from './Card';
import { Icon } from './Icon';

export interface StatCard {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange' | 'navy' | 'cyan';
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export interface DashboardStatsGridProps {
  stats: StatCard[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export const DashboardStatsGrid: React.FC<DashboardStatsGridProps> = ({
  stats,
  columns = 4,
  className = ''
}) => {
  const getColorVariant = (color: StatCard['color']) => {
    const colorMap = {
      blue: 'info' as const,
      green: 'success' as const,
      red: 'danger' as const,
      yellow: 'warning' as const,
      purple: 'impacta' as const,
      orange: 'warning' as const,
      navy: 'impacta' as const,
      cyan: 'impacta' as const
    };
    return colorMap[color];
  };

  const getGridCols = (cols: number) => {
    const colMap = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
    };
    return colMap[cols as keyof typeof colMap];
  };

  return (
    <div className={`grid ${getGridCols(columns)} gap-6 ${className}`}>
      {stats.map((stat, index) => (
        <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <Icon size="xl" variant={getColorVariant(stat.color)} ariaLabel={stat.title}>
              {stat.icon}
            </Icon>
            {stat.trend && (
              <div className={`flex items-center text-sm ${
                stat.trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                <span className="mr-1">
                  {stat.trend.isPositive ? '↗' : '↘'}
                </span>
                {Math.abs(stat.trend.value)}%
              </div>
            )}
          </div>
          
          <div className="space-y-1">
            <div className="text-2xl font-bold text-gray-900">
              {stat.value}
            </div>
            <div className="text-sm font-medium text-gray-700">
              {stat.title}
            </div>
            {stat.description && (
              <p className="text-xs text-gray-500 mt-1">
                {stat.description}
              </p>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default DashboardStatsGrid;
