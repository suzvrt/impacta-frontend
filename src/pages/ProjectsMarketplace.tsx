import { useState, useEffect } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { SearchBar } from '../components/common/SearchBar';
import { FilterAccordion } from '../components/common/FilterAccordion';
import { Card } from '../components/ui/Card';
import { DashboardPageLayout } from '../components/layout';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { projectsApi } from '../services/api';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import type { ProjectWithLegacy } from '../interfaces/Project';
import { ProjectsMarketplaceSkeleton } from '../components/common/ProjectsMarketplaceSkeleton';

export const ProjectsMarketplace = () => {
  const [projects, setProjects] = useState<ProjectWithLegacy[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectWithLegacy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'rank' | 'impact' | 'recent' | 'value_low' | 'value_high'>('rank');

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSDGs, setSelectedSDGs] = useState<string[]>([]);
  const [selectedValueRange, setSelectedValueRange] = useState<{ min: number | null; max: number | null }>({ min: null, max: null });
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('');

  // Available filter options
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);
  const [availableSDGs, setAvailableSDGs] = useState<string[]>([]);
  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [availableCities, setAvailableCities] = useState<string[]>([]);
  const [availableStatuses, setAvailableStatuses] = useState<string[]>([]);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileFilterOpen]);

  // Load projects with enhanced error handling and timeout
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null); // Clear any previous errors
        
        // Add timeout to prevent hanging
        const response = await Promise.race([
          projectsApi.getAll(),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Projects loading timeout')), 25000)
          )
        ]) as any;
        
        if (Array.isArray(response)) {
          setProjects(response);
          
          // Extract unique filter options
          const categories = [...new Set(response.map(p => p.category).filter(Boolean))];
          const sdgs = [...new Set(response.flatMap(p => p.sdgs || []))].sort((a, b) => parseInt(a) - parseInt(b));
          const states = [...new Set(response.map(p => p.projectState).filter(Boolean))].sort();
          const cities = [...new Set(response.map(p => p.projectCity).filter(Boolean))].sort();
          const statuses = [...new Set(response.map(p => p.status).filter(Boolean))].sort();
          
          setAvailableCategories(categories);
          setAvailableSDGs(sdgs);
          setAvailableStates(states);
          setAvailableCities(cities);
          setAvailableStatuses(statuses);
        } else {
          console.error('Unexpected API response format:', response);
          setError('Formato de dados inesperado. Tente recarregar a página.');
        }
      } catch (err: any) {
        console.error('Error fetching projects:', err);
        
        // More specific error messages
        if (err.message?.includes('timeout')) {
          setError('O carregamento está demorando mais que o esperado. Tente recarregar a página.');
        } else if (err.message?.includes('Network Error') || err.code === 'NETWORK_ERROR') {
          setError('Erro de conexão. Verifique sua internet e tente novamente.');
        } else if (err.response?.status >= 500) {
          setError('Erro interno do servidor. Tente novamente em alguns instantes.');
        } else {
          setError('Erro ao carregar projetos. Tente novamente em alguns instantes.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...projects];

    // Search filter
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(search) ||
        project.executiveSummary?.toLowerCase().includes(search) ||
        project.description?.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    // SDG filter
    if (selectedSDGs.length > 0) {
      filtered = filtered.filter(project => 
        project.sdgs && project.sdgs.some(sdg => selectedSDGs.includes(sdg))
      );
    }

    // Value range filter
    if (selectedValueRange.min !== null || selectedValueRange.max !== null) {
      filtered = filtered.filter(project => {
        const amount = project.totalAmountRequested || project.targetAmount || 0;
        const minCheck = selectedValueRange.min === null || amount >= selectedValueRange.min;
        const maxCheck = selectedValueRange.max === null || amount <= selectedValueRange.max;
        return minCheck && maxCheck;
      });
    }

    // Location filter (states)
    if (selectedStates.length > 0) {
      filtered = filtered.filter(project => 
        project.projectState && selectedStates.includes(project.projectState)
      );
    }

    // Location filter (cities)
    if (selectedCities.length > 0) {
      filtered = filtered.filter(project => 
        project.projectCity && selectedCities.includes(project.projectCity)
      );
    }

    // Status filter
    if (selectedStatus) {
      filtered = filtered.filter(project => project.status === selectedStatus);
    }

    // Sorting
    const getDate = (p: ProjectWithLegacy) => {
      return p.approvedAt || p.submittedAt || '';
    };

    const getAmount = (p: ProjectWithLegacy) => {
      return (p.totalAmountRequested as number) || (p.targetAmount as number) || 0;
    };

    if (sortBy === 'rank') {
      filtered.sort((a, b) => {
        // Use backend impactScore if available, otherwise treat as 0 (low priority)
        const sa = (typeof a.impactScore === 'number' && a.impactScore > 0) ? a.impactScore : 0;
        const sb = (typeof b.impactScore === 'number' && b.impactScore > 0) ? b.impactScore : 0;
        if (sb !== sa) return sb - sa;
        // Tie-breaker: most recent first
        return (new Date(getDate(b)).getTime() || 0) - (new Date(getDate(a)).getTime() || 0);
      });
    } else if (sortBy === 'impact') {
      filtered.sort((a, b) => {
        // Use backend impactScore if available, otherwise treat as 0 (low priority)
        const ia = (typeof a.impactScore === 'number' && a.impactScore > 0) ? a.impactScore : 0;
        const ib = (typeof b.impactScore === 'number' && b.impactScore > 0) ? b.impactScore : 0;
        return ib - ia;
      });
    } else if (sortBy === 'recent') {
      filtered.sort((a, b) => (new Date(getDate(b)).getTime() || 0) - (new Date(getDate(a)).getTime() || 0));
    } else if (sortBy === 'value_low') {
      filtered.sort((a, b) => getAmount(a) - getAmount(b));
    } else if (sortBy === 'value_high') {
      filtered.sort((a, b) => getAmount(b) - getAmount(a));
    }

    setFilteredProjects(filtered);
  }, [projects, searchTerm, selectedCategory, selectedSDGs, selectedValueRange, selectedStates, selectedCities, selectedStatus, sortBy]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedSDGs([]);
    setSelectedValueRange({ min: null, max: null });
    setSelectedStates([]);
    setSelectedCities([]);
    setSelectedStatus('');
  };

  // Count active filters
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedCategory) count++;
    if (selectedSDGs.length > 0) count++;
    if (selectedValueRange.min !== null || selectedValueRange.max !== null) count++;
    if (selectedStates.length > 0) count++;
    if (selectedCities.length > 0) count++;
    if (selectedStatus) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  if (loading) {
    return <ProjectsMarketplaceSkeleton itemCount={9} />;
  }

  if (error) {
    const handleRetry = () => {
      setError(null);
      setLoading(true);
      window.location.reload();
    };

    return (
      <DashboardPageLayout
        title={messages.marketplace.title}
        subtitle={messages.marketplace.subtitle}
        showBackButton={true}
      >
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="mb-4">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-error-600 mb-2 font-semibold">Erro ao carregar projetos</p>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-600 text-sm">
                {error.includes('timeout') 
                  ? 'O carregamento está demorando mais que o esperado.'
                  : error.includes('conexão')
                  ? 'Verifique sua conexão com a internet.'
                  : 'Algo deu errado ao carregar a lista de projetos.'
                }
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={handleRetry}
                  variant="primary"
                  size="default"
                  className="flex items-center gap-2"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Tentar Novamente
                </Button>
                
                <Button
                  onClick={() => window.history.back()}
                  variant="secondary"
                  size="default"
                >
                  Voltar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DashboardPageLayout>
    );
  }

  return (
    <DashboardPageLayout
      title={messages.marketplace.title}
      subtitle={messages.marketplace.subtitle}
      showBackButton={true}
    >
      <div className="space-y-6">
        {/* Search and Filters */}
        <Card className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
              <div className="w-full sm:flex-1">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder={messages.marketplace.searchPlaceholder}
                />
              </div>
              <div className="flex w-full sm:w-auto gap-2">
                <div className="flex-1 sm:w-56">
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    options={[
                      { value: 'rank', label: 'Relevância (Beta)' },
                      { value: 'impact', label: 'Maior Impacto' },
                      { value: 'recent', label: 'Mais Recentes' },
                      { value: 'value_low', label: 'Menor Valor' },
                      { value: 'value_high', label: 'Maior Valor' },
                    ]}
                    aria-label="Ordenação do marketplace"
                  />
                </div>
                {/* Mobile Filter Button */}
                {isMobile ? (
                  <button
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 min-h-[48px] bg-impacta-blue text-white rounded-xl font-medium shadow-md sm:hidden"
                    onClick={() => setIsMobileFilterOpen(true)}
                    aria-label="Abrir filtros"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0013 14.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 017 17v-2.586a1 1 0 00-.293-.707L3.293 6.707A1 1 0 013 6V4z" />
                    </svg>
                    Filtrar{activeFiltersCount > 0 && (
                      <span className="ml-1 bg-white text-impacta-blue rounded-full px-2 py-0.5 text-xs font-bold">{activeFiltersCount}</span>
                    )}
                  </button>
                ) : (
                  /* Desktop Filter Toggle Button */
                  <button
                    onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
                    className="flex-shrink-0 h-[38px] w-12 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center relative"
                  >
                    <svg
                      className="h-5 w-5 text-impacta-blue/60"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                      />
                    </svg>
                    {activeFiltersCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-impacta-blue text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                        {activeFiltersCount}
                      </span>
                    )}
                  </button>
                )}
              </div>
            </div>
            {/* Desktop Filters */}
            {!isMobile && (
              <FilterAccordion
                categories={availableCategories}
                sdgs={availableSDGs}
                states={availableStates}
                cities={availableCities}
                statuses={availableStatuses}
                selectedCategory={selectedCategory}
                selectedSDGs={selectedSDGs}
                selectedValueRange={selectedValueRange}
                selectedStates={selectedStates}
                selectedCities={selectedCities}
                selectedStatus={selectedStatus}
                onCategoryChange={setSelectedCategory}
                onSDGsChange={setSelectedSDGs}
                onValueRangeChange={setSelectedValueRange}
                onStatesChange={setSelectedStates}
                onCitiesChange={setSelectedCities}
                onStatusChange={setSelectedStatus}
                isExpanded={isFiltersExpanded}
                onToggle={() => setIsFiltersExpanded(!isFiltersExpanded)}
              />
            )}
          </Card>

          {/* Mobile Filter Sidebar */}
          {isMobile && isMobileFilterOpen && (
            <>
              {/* Overlay */}
              <div
                className="fixed inset-0 bg-black bg-opacity-40 z-[9999] transition-opacity duration-300"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Fechar filtros"
              />
              {/* Sidebar from bottom with animation */}
              <div className="fixed inset-0 z-[9999] flex items-end sm:hidden">
                <div className="w-full bg-white rounded-t-2xl shadow-2xl max-h-[90vh] overflow-hidden transition-transform duration-300 ease-in-out transform relative flex flex-col">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-impacta-blue/10 flex-shrink-0">
                    <span className="text-lg font-semibold text-impacta-blue">Filtros</span>
                    <button
                      className="p-2 rounded-full hover:bg-impacta-blue/5"
                      onClick={() => setIsMobileFilterOpen(false)}
                      aria-label="Fechar filtros"
                    >
                      <svg className="w-6 h-6 text-impacta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto">
                    <div className="p-4 pb-6">
                      <FilterAccordion
                        categories={availableCategories}
                        sdgs={availableSDGs}
                        states={availableStates}
                        cities={availableCities}
                        statuses={availableStatuses}
                        selectedCategory={selectedCategory}
                        selectedSDGs={selectedSDGs}
                        selectedValueRange={selectedValueRange}
                        selectedStates={selectedStates}
                        selectedCities={selectedCities}
                        selectedStatus={selectedStatus}
                        onCategoryChange={setSelectedCategory}
                        onSDGsChange={setSelectedSDGs}
                        onValueRangeChange={setSelectedValueRange}
                        onStatesChange={setSelectedStates}
                        onCitiesChange={setSelectedCities}
                        onStatusChange={setSelectedStatus}
                        isExpanded={true}
                        onToggle={() => {}}
                      />
                    </div>
                  </div>
                  {/* Sticky bottom actions */}
                  <div className="flex-shrink-0 bg-white border-t border-primary-100 px-4 py-3 flex gap-2">
                    <button
                      className="flex-1 py-3 rounded-lg bg-gray-100 text-primary-900 font-medium"
                      onClick={clearAllFilters}
                    >
                      Limpar
                    </button>
                    <button
                                                  className="flex-1 py-3 rounded-lg bg-impacta-blue text-white font-semibold shadow-md"
                      onClick={() => setIsMobileFilterOpen(false)}
                    >
                      Aplicar filtros
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Results Summary */}
          {(searchTerm || selectedCategory || selectedSDGs.length > 0 || selectedValueRange.min !== null || selectedValueRange.max !== null || selectedStates.length > 0 || selectedCities.length > 0 || selectedStatus) && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-primary-900/70">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}
              </p>
              {filteredProjects.length !== projects.length && (
                <button
                  onClick={clearAllFilters}
                  className={designSystem.button.ghost}
                >
                  Limpar todos os filtros
                </button>
              )}
            </div>
          )}

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className={designSystem.responsive.gridCards}>
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <div className="text-secondary-500 mb-4">
                {searchTerm || selectedCategory || selectedSDGs.length > 0 || selectedValueRange.min !== null || selectedValueRange.max !== null || selectedStates.length > 0 || selectedCities.length > 0 || selectedStatus
                  ? messages.common.noResults
                  : messages.marketplace.noProjectsFound
                }
              </div>
              {(searchTerm || selectedCategory || selectedSDGs.length > 0 || selectedValueRange.min !== null || selectedValueRange.max !== null || selectedStates.length > 0 || selectedCities.length > 0 || selectedStatus) && (
                <div className="space-y-2">
                  <p className="text-sm text-secondary-400">{messages.common.adjustFilters}</p>
                  <button
                    onClick={clearAllFilters}
                    className={designSystem.button.secondary}
                  >
                    {messages.common.clearFilters}
                  </button>
                </div>
              )}
            </Card>
          )}
        </div>
      </DashboardPageLayout>
  );
}; 