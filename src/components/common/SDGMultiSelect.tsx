import { useState, useRef, useEffect } from 'react';
import { designSystem } from '../../styles/components';
import { messages } from '../../i18n/messages';
import { Portal } from './Portal';

interface SDGMultiSelectProps {
  label: string;
  selectedSDGs: string[];
  onChange: (sdgs: string[]) => void;
  availableSDGs: string[];
}

export const SDGMultiSelect = ({ label, selectedSDGs, onChange, availableSDGs }: SDGMultiSelectProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Sort SDGs in ascending numerical order
  const sortedSDGs = [...availableSDGs].sort((a, b) => {
    const numA = parseInt(a);
    const numB = parseInt(b);
    return numA - numB;
  });

  const toggleSDG = (sdg: string) => {
    if (selectedSDGs.includes(sdg)) {
      onChange(selectedSDGs.filter(s => s !== sdg));
    } else {
      onChange([...selectedSDGs, sdg]);
    }
  };

  const clearAll = () => {
    onChange([]);
  };

  const selectAll = () => {
    onChange([...sortedSDGs]);
  };

  // Calculate dropdown position when expanded
  useEffect(() => {
    if (isExpanded && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 8, // 8px spacing
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  }, [isExpanded]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        // Check if click is inside the dropdown portal
        const dropdownElement = document.querySelector('[data-sdg-dropdown]');
        if (!dropdownElement || !dropdownElement.contains(event.target as Node)) {
          setIsExpanded(false);
        }
      }
    };

    if (isExpanded) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isExpanded]);

  const getSDGLabel = (sdgNumber: string) => {
    const fullLabel = messages.auth.register.sdgs[parseInt(sdgNumber) as keyof typeof messages.auth.register.sdgs];
    if (fullLabel) {
      // Extract just the title part after the number and dash
      const parts = fullLabel.split(' - ');
      return parts.length > 1 ? parts[1] : fullLabel;
    }
    return `ODS ${sdgNumber}`;
  };

  return (
    <div className="flex flex-col gap-3">
      {label && (
        <label className={`${designSystem.heading.caption} font-semibold text-primary-900`}>{label}</label>
      )}
      
      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className={`${designSystem.select.base} text-sm py-2 px-3 bg-white border border-primary-200 rounded focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition-all duration-200 flex items-center justify-between w-full text-left min-h-[36px] touch-manipulation`}
        >
          <span className="truncate text-base pr-2">
            {selectedSDGs.length === 0 
              ? messages.filters.all 
              : `${selectedSDGs.length} ODS selecionado${selectedSDGs.length > 1 ? 's' : ''}`
            }
          </span>
          <svg
            className={`h-5 w-5 transition-transform duration-300 flex-shrink-0 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isExpanded && (
          <Portal>
            <div 
              data-sdg-dropdown
              className="fixed z-50 bg-white border border-primary-200 rounded-lg shadow-lg overflow-hidden"
              style={{
                top: dropdownPosition.top,
                left: dropdownPosition.left,
                width: dropdownPosition.width,
                minWidth: '280px'
              }}
            >
            {/* Mobile-Optimized Header */}
            <div className="px-3 py-2 border-b border-primary-100 bg-primary-50/50">
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary-900/70 font-medium">
                  {selectedSDGs.length}/{sortedSDGs.length} selecionados
                </span>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={selectAll}
                    className="text-primary-600 hover:text-primary-700 font-medium py-1 px-2 rounded transition-colors touch-manipulation"
                  >
                    Todos
                  </button>
                  <span className="text-primary-300">|</span>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-primary-600 hover:text-primary-700 font-medium py-1 px-2 rounded transition-colors touch-manipulation"
                  >
                    Limpar
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile-Optimized SDG Grid */}
            <div className="p-2 overflow-y-auto max-h-48">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {sortedSDGs.map((sdg) => (
                                      <label
                      key={sdg}
                      className="flex items-center gap-2 p-2 hover:bg-primary-50 rounded cursor-pointer transition-colors text-sm border border-transparent hover:border-primary-200 min-h-[44px] touch-manipulation"
                    >
                    <input
                      type="checkbox"
                      checked={selectedSDGs.includes(sdg)}
                      onChange={() => toggleSDG(sdg)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-primary-300 rounded flex-shrink-0"
                    />
                                          <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="bg-primary-100 text-primary-900 text-xs font-bold px-2 py-1 rounded flex-shrink-0 min-w-[32px] text-center">
                          {sdg}
                        </span>
                        <span className="text-xs text-primary-900 leading-tight break-words">
                          {getSDGLabel(sdg)}
                        </span>
                      </div>
                  </label>
                ))}
              </div>
            </div>
            </div>
          </Portal>
        )}
      </div>

      {/* Mobile-Optimized Selected SDGs Display */}
      {selectedSDGs.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {selectedSDGs.sort((a, b) => parseInt(a) - parseInt(b)).slice(0, 6).map((sdg) => (
            <span
              key={sdg}
              className="inline-flex items-center gap-1 bg-primary-100 text-primary-900 text-xs px-2 py-1 rounded min-h-[28px]"
            >
              <span className="font-bold">{sdg}</span>
              <button
                type="button"
                onClick={() => toggleSDG(sdg)}
                className="text-primary-600 hover:text-primary-800 text-sm leading-none w-4 h-4 flex items-center justify-center rounded-full hover:bg-primary-200 transition-colors touch-manipulation"
                title={`Remover ODS ${sdg}`}
              >
                ×
              </button>
            </span>
          ))}
          {selectedSDGs.length > 6 && (
            <span className="text-xs text-primary-600 py-1 px-1 flex items-center">
              +{selectedSDGs.length - 6}
            </span>
          )}
        </div>
      )}
    </div>
  );
}; 