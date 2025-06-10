import { useState, useRef, useEffect } from 'react';
import { designSystem } from '../../styles/components';
import { Portal } from './Portal';
import { messages } from '../../i18n/messages';

interface LocationFilterProps {
  label: string;
  selectedStates: string[];
  selectedCities: string[];
  onStatesChange: (states: string[]) => void;
  onCitiesChange: (cities: string[]) => void;
  availableStates: string[];
  availableCities: string[];
}

export const LocationFilter = ({ 
  label, 
  selectedStates, 
  selectedCities, 
  onStatesChange, 
  onCitiesChange, 
  availableStates, 
  availableCities 
}: LocationFilterProps) => {
  const [activeTab, setActiveTab] = useState<'states' | 'cities'>('states');
  const [isExpanded, setIsExpanded] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleState = (state: string) => {
    if (selectedStates.includes(state)) {
      onStatesChange(selectedStates.filter(s => s !== state));
    } else {
      onStatesChange([...selectedStates, state]);
    }
  };

  const toggleCity = (city: string) => {
    if (selectedCities.includes(city)) {
      onCitiesChange(selectedCities.filter(c => c !== city));
    } else {
      onCitiesChange([...selectedCities, city]);
    }
  };

  const clearAllStates = () => {
    onStatesChange([]);
  };

  const clearAllCities = () => {
    onCitiesChange([]);
  };

  const selectAllStates = () => {
    onStatesChange([...availableStates]);
  };

  const selectAllCities = () => {
    onCitiesChange([...availableCities]);
  };

  const getTotalSelected = () => {
    return selectedStates.length + selectedCities.length;
  };

  const getSummaryText = () => {
    const total = getTotalSelected();
    if (total === 0) return messages.filters.all;
    
    const parts = [];
    if (selectedStates.length > 0) {
      parts.push(`${selectedStates.length} estado${selectedStates.length > 1 ? 's' : ''}`);
    }
    if (selectedCities.length > 0) {
      parts.push(`${selectedCities.length} cidade${selectedCities.length > 1 ? 's' : ''}`);
    }
    
    return parts.join(', ') + ' selecionado' + (total > 1 ? 's' : '');
  };

  // Sort states and cities alphabetically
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
        const dropdownElement = document.querySelector('[data-location-dropdown]');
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

  const sortedStates = [...availableStates].sort();
  const sortedCities = [...availableCities].sort();

  return (
    <div className="flex flex-col gap-1">
      <label className={`${designSystem.heading.caption} font-medium text-xs`}>{label}</label>
      
      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className={`${designSystem.select.base} text-sm flex items-center justify-between w-full text-left min-h-[36px] py-2 px-3 touch-manipulation`}
        >
          <span className="truncate text-base pr-2">
            {getSummaryText()}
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
              data-location-dropdown
              className="fixed z-50 bg-white border border-primary-200 rounded-lg shadow-lg"
              style={{
                top: dropdownPosition.top,
                left: dropdownPosition.left,
                width: dropdownPosition.width,
                minWidth: '320px'
              }}
            >
            {/* Mobile-Optimized Tabs */}
            <div className="flex border-b border-primary-200">
              <button
                type="button"
                onClick={() => setActiveTab('states')}
                className={`flex-1 px-3 py-3 text-sm font-medium transition-colors min-h-[40px] touch-manipulation ${
                  activeTab === 'states'
                    ? 'bg-primary-50 text-primary-900 border-b-2 border-primary-600'
                    : 'text-primary-600 hover:text-primary-900 hover:bg-primary-50'
                }`}
              >
                Estados ({selectedStates.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('cities')}
                className={`flex-1 px-3 py-3 text-sm font-medium transition-colors min-h-[40px] touch-manipulation ${
                  activeTab === 'cities'
                    ? 'bg-primary-50 text-primary-900 border-b-2 border-primary-600'
                    : 'text-primary-600 hover:text-primary-900 hover:bg-primary-50'
                }`}
              >
                Cidades ({selectedCities.length})
              </button>
            </div>

            {/* States Tab */}
            {activeTab === 'states' && (
              <div className="max-h-64 overflow-y-auto">
                {/* Header with bulk actions - Mobile Optimized */}
                <div className="p-3 border-b border-primary-100 bg-primary-50/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-900/70 font-medium">
                      {selectedStates.length} de {sortedStates.length} selecionados
                    </span>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={selectAllStates}
                        className="text-primary-600 hover:text-primary-700 font-medium py-1 px-2 rounded transition-colors touch-manipulation"
                      >
                        Todos
                      </button>
                      <span className="text-primary-300">|</span>
                      <button
                        type="button"
                        onClick={clearAllStates}
                        className="text-primary-600 hover:text-primary-700 font-medium py-1 px-2 rounded transition-colors touch-manipulation"
                      >
                        Limpar
                      </button>
                    </div>
                  </div>
                </div>

                {/* States List - Mobile Optimized */}
                <div className="p-3">
                  {sortedStates.map((state) => (
                    <label
                      key={state}
                      className="flex items-center gap-3 p-3 hover:bg-primary-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-primary-200 min-h-[52px] touch-manipulation"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStates.includes(state)}
                        onChange={() => toggleState(state)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-primary-300 rounded flex-shrink-0"
                      />
                      <span className="text-sm text-primary-900 font-medium">{state}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Cities Tab */}
            {activeTab === 'cities' && (
              <div className="max-h-64 overflow-y-auto">
                {/* Header with bulk actions - Mobile Optimized */}
                <div className="p-3 border-b border-primary-100 bg-primary-50/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-900/70 font-medium">
                      {selectedCities.length} de {sortedCities.length} selecionados
                    </span>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={selectAllCities}
                        className="text-primary-600 hover:text-primary-700 font-medium py-1 px-2 rounded transition-colors touch-manipulation"
                      >
                        Todos
                      </button>
                      <span className="text-primary-300">|</span>
                      <button
                        type="button"
                        onClick={clearAllCities}
                        className="text-primary-600 hover:text-primary-700 font-medium py-1 px-2 rounded transition-colors touch-manipulation"
                      >
                        Limpar
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cities List - Mobile Optimized */}
                <div className="p-3">
                  {sortedCities.map((city) => (
                    <label
                      key={city}
                      className="flex items-center gap-3 p-3 hover:bg-primary-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-primary-200 min-h-[52px] touch-manipulation"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCities.includes(city)}
                        onChange={() => toggleCity(city)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-primary-300 rounded flex-shrink-0"
                      />
                      <span className="text-sm text-primary-900 font-medium">{city}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            </div>
          </Portal>
        )}
      </div>

      {/* Selected Locations Display - Mobile Optimized */}
      {getTotalSelected() > 0 && (
        <div className="space-y-3">
          {selectedStates.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-primary-700 font-medium py-1">Estados:</span>
              {selectedStates.map((state) => (
                <span
                  key={state}
                  className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 text-xs px-2 py-1 rounded-lg min-h-[32px]"
                >
                  {state}
                  <button
                    type="button"
                    onClick={() => toggleState(state)}
                    className="text-blue-600 hover:text-blue-800 text-lg leading-none w-5 h-5 flex items-center justify-center rounded-full hover:bg-blue-200 transition-colors touch-manipulation"
                    title={`Remover ${state}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          
          {selectedCities.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-primary-700 font-medium py-1">Cidades:</span>
              {selectedCities.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-2 bg-green-100 text-green-900 text-xs px-2 py-1 rounded-lg min-h-[32px]"
                >
                  {city}
                  <button
                    type="button"
                    onClick={() => toggleCity(city)}
                    className="text-green-600 hover:text-green-800 text-lg leading-none w-5 h-5 flex items-center justify-center rounded-full hover:bg-green-200 transition-colors touch-manipulation"
                    title={`Remover ${city}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}; 