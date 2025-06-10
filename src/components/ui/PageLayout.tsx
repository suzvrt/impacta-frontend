import { ReactNode } from 'react';
import { designSystem } from '../../styles/components';

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export const PageLayout = ({ title, subtitle, children, className = '' }: PageLayoutProps) => {
  return (
    <div className={`${designSystem.container} ${className}`}>
      <div className={designSystem.section}>
        <h1 className={designSystem.heading.h1}>{title}</h1>
        {subtitle && (
          <p className={`${designSystem.heading.subtitle} mt-2`}>{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
};