import { useState } from 'react';
import { FilterSelect } from './FilterSelect';
import { SDGMultiSelect } from './SDGMultiSelect';
import { ValueRangeFilter } from './ValueRangeFilter';
import { LocationFilter } from './LocationFilter';
import { SDGInfoModal } from '../modals/SDGInfoModal';
import { SDGGuideModal } from '../modals/SDGGuideModal';
import { messages } from '../../i18n/messages';

interface FilterAccordionProps {
  categories: string[];
  sdgs: string[];
  states: string[];
  cities: string[];
  statuses: string[];
  selectedCategory: string;
  selectedSDGs: string[];
  selectedValueRange: { min: number | null; max: number | null };
  selectedStates: string[];
  selectedCities: string[];
  selectedStatus: string;
  onCategoryChange: (value: string) => void;
  onSDGsChange: (sdgs: string[]) => void;
  onValueRangeChange: (range: { min: number | null; max: number | null }) => void;
  onStatesChange: (states: string[]) => void;
  onCitiesChange: (cities: string[]) => void;
  onStatusChange: (status: string) => void;
  isExpanded: boolean;
  onToggle: () => void;
}

export const FilterAccordion = ({
  categories,
  sdgs,
  states,
  cities,
  statuses,
  selectedCategory,
  selectedSDGs,
  selectedValueRange,
  selectedStates,
  selectedCities,
  selectedStatus,
  onCategoryChange,
  onSDGsChange,
  onValueRangeChange,
  onStatesChange,
  onCitiesChange,
  onStatusChange,
  isExpanded,
}: FilterAccordionProps) => {
  const [selectedSDGForInfo, setSelectedSDGForInfo] = useState<number | null>(null);
  const [isSDGModalOpen, setIsSDGModalOpen] = useState(false);  
  const [isSDGGuideModalOpen, setIsSDGGuideModalOpen] = useState(false);

  // Get active filters count for display
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedCategory) count++;
    if (selectedSDGs.length > 0) count++;
    if (selectedValueRange.min !== null || selectedValueRange.max !== null) count++;
    if (selectedStates.length > 0 || selectedCities.length > 0) count++;
    if (selectedStatus) count++;
    return count;
  };

  // Get active filters for display
  const getActiveFilters = () => {
    const activeFilters = [];
    
    if (selectedCategory) {
      const categoryLabel = getCategoryLabel(selectedCategory);
      activeFilters.push({ label: 'Categoria', value: categoryLabel });
    }
    
    if (selectedSDGs.length > 0) {
      const sdgLabel = selectedSDGs.length === 1 
        ? `ODS ${selectedSDGs[0]}` 
        : `${selectedSDGs.length} ODS`;
      activeFilters.push({ label: 'ODS', value: sdgLabel });
    }
    
    if (selectedValueRange.min !== null || selectedValueRange.max !== null) {
      let rangeLabel = 'Faixa personalizada';
      if (selectedValueRange.min !== null && selectedValueRange.max !== null) {
        rangeLabel = `R$ ${formatCurrency(selectedValueRange.min)} - R$ ${formatCurrency(selectedValueRange.max)}`;
      } else if (selectedValueRange.min !== null) {
        rangeLabel = `A partir de R$ ${formatCurrency(selectedValueRange.min)}`;
      } else if (selectedValueRange.max !== null) {
        rangeLabel = `Até R$ ${formatCurrency(selectedValueRange.max)}`;
      }
      activeFilters.push({ label: 'Valor', value: rangeLabel });
    }
    
    if (selectedStates.length > 0 || selectedCities.length > 0) {
      const locationParts = [];
      if (selectedStates.length > 0) {
        locationParts.push(`${selectedStates.length} estado${selectedStates.length > 1 ? 's' : ''}`);
      }
      if (selectedCities.length > 0) {
        locationParts.push(`${selectedCities.length} cidade${selectedCities.length > 1 ? 's' : ''}`);
      }
      activeFilters.push({ label: 'Localização', value: locationParts.join(', ') });
    }

    if (selectedStatus) {
      const statusLabel = getStatusLabel(selectedStatus);
      activeFilters.push({ label: 'Status', value: statusLabel });
    }

    return activeFilters;
  };

  const getCategoryLabel = (category: string) => {
    return messages.projectDetails.impactAreas[category as keyof typeof messages.projectDetails.impactAreas] || category;
  };

  const getStatusLabel = (status: string) => {
    return messages.projectDetails.status[status as keyof typeof messages.projectDetails.status] || 
           status.replace(/_/g, ' ').toUpperCase();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const clearAllFilters = () => {
    onCategoryChange('');
    onSDGsChange([]);
    onValueRangeChange({ min: null, max: null });
    onStatesChange([]);
    onCitiesChange([]);
    onStatusChange('');
  };

  const handleSDGInfoClick = (sdgNumber: string | null = null) => {
    if (sdgNumber) {
      // Specific SDG clicked - open detailed modal
      setSelectedSDGForInfo(parseInt(sdgNumber));
      setIsSDGModalOpen(true);
    } else {
      // General info button clicked - open guide modal
      setIsSDGGuideModalOpen(true);
    }
  };

  const closeSDGModal = () => {
    setIsSDGModalOpen(false);
    setSelectedSDGForInfo(null);
  };

  const closeSDGGuideModal = () => {
    setIsSDGGuideModalOpen(false);
  };

  const activeFilters = getActiveFilters();
  const activeFiltersCount = getActiveFiltersCount();

  if (!isExpanded) {
    return (
      <>
        {/* SDG Guide Modal */}
        <SDGGuideModal
          isOpen={isSDGGuideModalOpen}
          onClose={closeSDGGuideModal}
        />

        {/* SDG Info Modal */}
        <SDGInfoModal
          isOpen={isSDGModalOpen}
          sdg={selectedSDGForInfo}
          onClose={closeSDGModal}
          onSdgChange={(newSdg) => {
            setSelectedSDGForInfo(newSdg);
          }}
        />
      </>
    );
  }

  return (
    <>
      <div className="bg-white/50 backdrop-blur-sm border border-primary-200 rounded-xl shadow-brand">
        <div className="px-3 py-4">
          <div className="space-y-4">
              {/* Active Filters Summary - Mobile Optimized */}
              {activeFilters.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 p-3 bg-primary-50/50 rounded-lg border border-primary-100 gap-3">
                  <div className="flex flex-wrap gap-2">
                    {activeFilters.map((filter, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-2 bg-white text-primary-900 text-xs px-2 py-1 rounded-lg border border-primary-200 shadow-sm min-h-[32px]"
                      >
                        <span className="font-semibold">{filter.label}:</span>
                        <span className="break-words">{filter.value}</span>
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-primary-900/60 hover:text-red-600 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-red-50 min-h-[36px] touch-manipulation flex-shrink-0"
                  >
                    Limpar todos
                  </button>
                </div>
              )}

                            {/* Enhanced Filter Controls - Clean Layout */}
              <div className="space-y-4">
                {/* Top Row - Basic Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-white/70 rounded-lg p-3 border border-primary-100">
                    <FilterSelect
                      label="Categoria"
                      value={selectedCategory}
                      onChange={onCategoryChange}
                      options={categories}
                      getOptionLabel={getCategoryLabel}
                    />
                  </div>
                  
                  <div className="bg-white/70 rounded-lg p-3 border border-primary-100">
                    <FilterSelect
                      label="Status"
                      value={selectedStatus}
                      onChange={onStatusChange}
                      options={statuses}
                      getOptionLabel={getStatusLabel}
                    />
                  </div>

                  <div className="bg-white/70 rounded-lg p-3 border border-primary-100">
                    <LocationFilter
                      label="Localização"
                      selectedStates={selectedStates}
                      selectedCities={selectedCities}
                      onStatesChange={onStatesChange}
                      onCitiesChange={onCitiesChange}
                      availableStates={states}
                      availableCities={cities}
                    />
                  </div>
                </div>

                {/* Bottom Row - Complex Filters */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div className="bg-white/70 rounded-lg p-3 border border-primary-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-primary-900">
                        Objetivos de Desenvolvimento Sustentável
                      </span>
                      <button
                        onClick={() => handleSDGInfoClick()}
                        className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-800 transition-colors p-1 rounded hover:bg-primary-50 touch-manipulation"
                        title="Guia completo dos ODSs"
                      >
                        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <span>Saiba mais</span>
                      </button>
                    </div>
                    <SDGMultiSelect
                      label=""
                      selectedSDGs={selectedSDGs}
                      onChange={onSDGsChange}
                      availableSDGs={sdgs}
                    />
                    {/* Quick SDG Info Access for Selected SDGs */}
                    {selectedSDGs.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-primary-100">
                        <p className="text-xs text-primary-600 mb-2">Toque em um ODS para saber mais:</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedSDGs.slice(0, 6).map((sdg) => (
                            <button
                              key={sdg}
                              onClick={() => handleSDGInfoClick(sdg)}
                              className="text-xs bg-primary-100 text-primary-800 hover:bg-primary-200 px-2 py-1 rounded transition-colors font-medium min-h-[28px] min-w-[32px] touch-manipulation"
                              title={`Saiba mais sobre o ODS ${sdg}`}
                            >
                              {sdg}
                            </button>
                          ))}
                          {selectedSDGs.length > 6 && (
                            <span className="text-xs text-primary-500 py-1 px-1 flex items-center">
                              +{selectedSDGs.length - 6}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-white/70 rounded-lg p-3 border border-primary-100">
                    <ValueRangeFilter
                      label="Faixa de Valor"
                      value={selectedValueRange}
                      onChange={onValueRangeChange}
                    />
                  </div>
                </div>
              </div>

              {/* Filter Actions - Mobile Optimized */}
              <div className="flex flex-col sm:flex-row items-center justify-center mt-4 pt-3 border-t border-primary-100 gap-3">
                <div className="text-sm text-primary-900/60 text-center">
                  <span>
                    {activeFiltersCount > 0 
                      ? `${activeFiltersCount} filtro${activeFiltersCount > 1 ? 's' : ''} ativo${activeFiltersCount > 1 ? 's' : ''}`
                      : 'Nenhum filtro ativo'
                    }
                  </span>
                </div>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-xs bg-primary-100 text-primary-700 hover:bg-primary-200 px-4 py-2 rounded-lg transition-colors font-medium min-h-[36px] touch-manipulation"
                  >
                    Resetar Filtros
                  </button>
                )}
            </div>
          </div>
        </div>
      </div>

      {/* SDG Guide Modal */}
      <SDGGuideModal
        isOpen={isSDGGuideModalOpen}
        onClose={closeSDGGuideModal}
      />

      {/* SDG Info Modal */}
      <SDGInfoModal
        isOpen={isSDGModalOpen}
        sdg={selectedSDGForInfo}
        onClose={closeSDGModal}
      />
    </>
  );
}; 