import { useState } from 'react';
import { SDGIcon, sdgTitles } from './SDGIcon';
import { SDGBadge } from './SDGBadge';
import { Card } from '../ui/Card';

interface SDGShowcaseProps {
  title?: string;
  variant?: 'grid' | 'list' | 'compact';
  selectable?: boolean;
  selectedSdgs?: number[];
  onSdgToggle?: (sdg: number) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const SDGShowcase = ({
  title = 'Objetivos de Desenvolvimento Sustentável',
  variant = 'grid',
  selectable = false,
  selectedSdgs = [],
  onSdgToggle,
  size = 'md',
  className = '',
}: SDGShowcaseProps) => {
  const [hoveredSdg, setHoveredSdg] = useState<number | null>(null);
  
  const allSdgs = Array.from({ length: 17 }, (_, i) => i + 1);

  const handleSdgClick = (sdg: number) => {
    if (selectable && onSdgToggle) {
      onSdgToggle(sdg);
    }
  };

  const isSelected = (sdg: number) => selectedSdgs.includes(sdg);

  if (variant === 'compact') {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {allSdgs.map((sdg) => (
          <SDGIcon
            key={sdg}
            sdg={sdg}
            size="sm"
            className={`
              ${selectable ? 'cursor-pointer' : ''}
              ${isSelected(sdg) ? 'ring-2 ring-primary-500 ring-offset-2' : ''}
            `}
            onClick={() => handleSdgClick(sdg)}
          />
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className={`space-y-3 ${className}`}>
        <h3 className="text-lg font-semibold text-primary-900 mb-4">{title}</h3>
        {allSdgs.map((sdg) => (
          <div
            key={sdg}
            className={`
              flex items-center gap-4 p-3 rounded-lg border border-primary-100
              ${selectable ? 'cursor-pointer hover:bg-primary-50' : ''}
              ${isSelected(sdg) ? 'bg-primary-50 border-primary-300' : 'bg-white'}
              transition-all duration-200
            `}
            onClick={() => handleSdgClick(sdg)}
          >
            <SDGIcon sdg={sdg} size={size} />
            <div className="flex-1">
              <h4 className="font-medium text-primary-900">ODS {sdg}</h4>
              <p className="text-sm text-primary-700">{sdgTitles[sdg]}</p>
            </div>
            {selectable && isSelected(sdg) && (
              <div className="text-primary-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Grid variant (default)
  return (
    <Card className={className}>
      <h3 className="text-lg font-semibold text-primary-900 mb-6">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {allSdgs.map((sdg) => (
          <div
            key={sdg}
            className={`
              relative group p-3 rounded-lg border border-primary-100 
              ${selectable ? 'cursor-pointer hover:border-primary-300 hover:shadow-md' : ''}
              ${isSelected(sdg) ? 'border-primary-500 bg-primary-50' : 'bg-white'}
              transition-all duration-200
            `}
            onMouseEnter={() => setHoveredSdg(sdg)}
            onMouseLeave={() => setHoveredSdg(null)}
            onClick={() => handleSdgClick(sdg)}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <SDGIcon 
                sdg={sdg} 
                size={size}
                className={isSelected(sdg) ? 'ring-2 ring-primary-500 ring-offset-2' : ''}
              />
              <div>
                <p className="font-medium text-primary-900 text-sm">ODS {sdg}</p>
                <p className="text-xs text-primary-600 leading-tight">
                  {sdgTitles[sdg]}
                </p>
              </div>
            </div>
            
            {selectable && isSelected(sdg) && (
                              <div className="absolute top-1 right-1 w-5 h-5 bg-impacta-blue rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            
            {hoveredSdg === sdg && !selectable && (
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 -translate-y-full">
                <div className="bg-primary-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  {sdgTitles[sdg]}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                    <div className="border-4 border-transparent border-t-primary-900"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {selectable && selectedSdgs.length > 0 && (
        <div className="mt-6 pt-4 border-t border-primary-200">
          <p className="text-sm text-primary-700 mb-3">
            ODSs Selecionados ({selectedSdgs.length}):
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedSdgs.map((sdg) => (
              <SDGBadge
                key={sdg}
                sdg={sdg}
                size="sm"
                variant="combined"
                onClick={() => handleSdgClick(sdg)}
                className="hover:opacity-75"
              />
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}; 