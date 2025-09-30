import React from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

export interface DashboardPageLayoutProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const DashboardPageLayout: React.FC<DashboardPageLayoutProps> = ({
  title,
  subtitle,
  showBackButton = true,
  actions,
  children,
  className = '',
  breadcrumbs
}) => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  {index > 0 && (
                    <svg className="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                  {crumb.href ? (
                    <a href={crumb.href} className="hover:text-gray-700">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-gray-900 font-medium">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {showBackButton && (
              <button
                onClick={handleBackClick}
                aria-label="Voltar"
                className="group relative flex items-center justify-center w-10 h-10 bg-white border border-navy/20 rounded-lg text-navy hover:bg-navy/5 hover:border-navy/30 hover:shadow-md hover:shadow-navy/10 active:scale-[0.95] transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-navy/30 focus:ring-offset-2 touch-manipulation"
                title="Voltar"
              >
                {/* Subtle background glow on hover */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-navy/5 to-navy/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Icon with subtle animation */}
                <div className="relative z-10 flex items-center justify-center">
                  <ArrowLeftIcon className="w-5 h-5 text-navy transition-transform duration-200 group-hover:-translate-x-0.5" />
                </div>
                
                {/* Subtle ripple effect on click */}
                <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 bg-navy/10 scale-0 group-active:scale-100 opacity-0 group-active:opacity-100 transition-all duration-150 ease-out transform origin-center" />
                </div>
              </button>
            )}
            <div>
              <h1 className="text-3xl font-bold text-navy mb-1">
                {title}
              </h1>
              {subtitle && (
                <p className="text-gray-600 text-lg">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          
          {actions && (
            <div className="flex items-center gap-3">
              {actions}
            </div>
          )}
        </div>

        {/* Page Content */}
        <div className={`space-y-6 ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardPageLayout;
