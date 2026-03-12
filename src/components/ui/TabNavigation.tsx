import React from 'react';

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
  disabled?: boolean;
}

export interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  variant?: 'default' | 'dashboard' | 'admin';
  className?: string;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  tabs,
  activeTab,
  onTabChange,
  variant = 'default',
  className = ''
}) => {
  const getTabStyles = (tab: Tab, isActive: boolean) => {
    const baseStyles = 'px-4 py-2 rounded-xl border transition-all duration-200 font-medium text-sm';
    
    if (tab.disabled) {
      return `${baseStyles} bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed`;
    }
    
    if (variant === 'admin') {
      return isActive
        ? `${baseStyles} bg-navy text-white border-navy shadow-sm`
        : `${baseStyles} bg-white border-navy-200 text-navy hover:bg-navy-50 hover:border-navy-300`;
    }
    
    if (variant === 'dashboard') {
      return isActive
        ? `${baseStyles} bg-impacta-blue text-white border-impacta-blue shadow-sm`
        : `${baseStyles} bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300`;
    }
    
    // Default variant
    return isActive
      ? `${baseStyles} bg-navy text-white border-navy shadow-sm`
      : `${baseStyles} bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300`;
  };

  return (
    <div className={`mb-6 ${className}`}>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && onTabChange(tab.id)}
            disabled={tab.disabled}
            className={getTabStyles(tab, activeTab === tab.id)}
            title={tab.disabled ? 'Indisponível' : undefined}
          >
            <div className="flex items-center gap-2">
              {tab.icon && (
                <span className="text-base">
                  {tab.icon}
                </span>
              )}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${
                  activeTab === tab.id 
                    ? 'bg-white/20 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;
