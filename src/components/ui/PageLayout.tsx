import { ReactNode } from 'react';
import { designSystem } from '../../styles/components';

interface PageLayoutProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export const PageLayout = ({ title, subtitle, children, className = '' }: PageLayoutProps) => {
  return (
    <div className={`${designSystem.container} ${className}`}>
      {title && (<div className={`${designSystem.section} px-4 sm:px-0 pt-4 pb-4 sm:pt-8 sm:pb-10`}>
        {title && (
          <h1 className={designSystem.heading.h1}>{title}</h1>
        )}
        {subtitle && (
          <p className={`${designSystem.heading.subtitle} mt-2`}>{subtitle}</p>
        )}
      </div>)}
      {children}
    </div>
  );
};