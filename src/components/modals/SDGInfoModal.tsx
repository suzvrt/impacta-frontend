import { useState, useEffect } from 'react';
import { 
  ClipboardDocumentListIcon, 
  TagIcon, 
  GlobeAltIcon, 
  LinkIcon 
} from '@heroicons/react/24/outline';
import { Portal } from '../common';
import { Button } from '../ui/Button';
import { SDGIcon } from '../sdg/SDGIcon';
import { getSDGDetail, getRelatedSDGs } from '../../data/sdgDetails';

interface SDGInfoModalProps {
  isOpen: boolean;
  sdg: number | null;
  onClose: () => void;
  onSdgChange?: (sdg: number) => void;
}

type TabType = 'overview' | 'targets' | 'context' | 'related';

export const SDGInfoModal = ({ isOpen, sdg, onClose, onSdgChange }: SDGInfoModalProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Reset to overview tab when SDG changes
  useEffect(() => {
    if (sdg) {
      setActiveTab('overview');
    }
  }, [sdg]);

  if (!isOpen || !sdg) return null;

  const sdgDetail = getSDGDetail(sdg);
  const relatedSDGs = getRelatedSDGs(sdg);

  if (!sdgDetail) return null;

  const handleSdgClick = (targetSdg: number) => {
    if (onSdgChange && targetSdg !== sdg) {
      onSdgChange(targetSdg);
    }
  };

  const tabs = [
    { id: 'overview' as TabType, label: 'Visão Geral', shortLabel: 'Geral', icon: <ClipboardDocumentListIcon className="w-5 h-5" /> },
    { id: 'targets' as TabType, label: 'Metas', shortLabel: 'Metas', icon: <TagIcon className="w-5 h-5" /> },
    { id: 'context' as TabType, label: 'Contexto', shortLabel: 'Contexto', icon: <GlobeAltIcon className="w-5 h-5" /> },
    { id: 'related' as TabType, label: 'ODSs Relacionados', shortLabel: 'Relacionados', icon: <LinkIcon className="w-5 h-5" /> }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="bg-navy/5 border border-navy/10 rounded-xl p-6">
              <h3 className="text-xl font-bold text-navy mb-4">Objetivo Principal</h3>
              <p className="text-navy/80 text-base leading-relaxed">
                {sdgDetail.description}
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-navy">Descrição Completa</h3>
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
                <p>{sdgDetail.fullDescription}</p>
              </div>
            </div>

            {sdgDetail.keyIndicators && sdgDetail.keyIndicators.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-navy">Principais Indicadores</h3>
                <div className="grid gap-3">
                  {sdgDetail.keyIndicators.map((indicator, index) => (
                    <div key={index} className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
                      <div className="w-2 h-2 bg-navy rounded-full mt-3 flex-shrink-0"></div>
                      <p className="text-gray-700 text-sm leading-relaxed">{indicator}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sdgDetail.relevantSectors && sdgDetail.relevantSectors.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-navy">Setores Relevantes</h3>
                <div className="flex flex-wrap gap-2">
                  {sdgDetail.relevantSectors.map((sector, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'targets':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <TagIcon className="w-6 h-6" />
                Metas Específicas
              </h3>
              <p className="text-blue-800 text-base leading-relaxed">
                Este ODS possui metas específicas que devem ser alcançadas até 2030.
              </p>
            </div>
            
            <div className="space-y-4">
              {sdgDetail.targets && sdgDetail.targets.length > 0 ? (
                <div className="grid gap-4">
                  {sdgDetail.targets.map((target, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-800 leading-relaxed">{target}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Metas específicas não disponíveis.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'context':
        return (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                🌍 Progresso Global
              </h3>
              <p className="text-green-800 text-base leading-relaxed">
                {sdgDetail.globalProgress}
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                🇧🇷 Contexto Brasileiro
              </h3>
              <p className="text-blue-800 text-base leading-relaxed">
                {sdgDetail.brazilianContext}
              </p>
            </div>
            
            {sdgDetail.challenges && sdgDetail.challenges.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-navy">Principais Desafios</h3>
                <div className="grid gap-3">
                  {sdgDetail.challenges.map((challenge, index) => (
                    <div key={index} className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                      <p className="text-red-800 text-sm leading-relaxed">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sdgDetail.opportunities && sdgDetail.opportunities.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-navy">Oportunidades</h3>
                <div className="grid gap-3">
                  {sdgDetail.opportunities.map((opportunity, index) => (
                    <div key={index} className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                      <p className="text-green-800 text-sm leading-relaxed">{opportunity}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'related':
        return (
          <div className="space-y-6">
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
                🔗 ODSs Interconectados
              </h3>
              <p className="text-purple-800 text-base leading-relaxed">
                Os ODSs são interconectados. Projetos podem contribuir para múltiplos objetivos simultaneamente.
              </p>
            </div>

            {relatedSDGs.length > 0 ? (
              <div className="space-y-4">
                {relatedSDGs.map((relatedSDG) => (
                  <button
                    key={relatedSDG.number}
                    onClick={() => handleSdgClick(relatedSDG.number)}
                    className="w-full bg-white border border-gray-200 rounded-xl p-5 hover:border-navy/30 hover:shadow-md transition-all duration-200 text-left group"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <SDGIcon sdg={relatedSDG.number} size="md" />
                      <div className="flex-1">
                        <h4 className="font-bold text-navy text-base group-hover:text-navy/70">
                          ODS {relatedSDG.number}
                        </h4>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <svg className="w-5 h-5 text-navy/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-sm text-navy/70 leading-relaxed mb-2 group-hover:text-navy/60">
                      {relatedSDG.title}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed group-hover:text-gray-500">
                      {relatedSDG.description}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Nenhum ODS relacionado encontrado.</p>
              </div>
            )}

            <div className="bg-navy/5 border border-navy/10 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-navy mb-3">Abordagem Integrada</h4>
                  <p className="text-navy/80 text-sm leading-relaxed">
                    Para maximizar o impacto, projetos devem considerar como suas ações 
                    podem contribuir para múltiplos ODSs simultaneamente, criando sinergias 
                    e evitando conflitos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Portal>
      <div className="fixed inset-0 z-[9999] bg-navy/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4">
        {/* Mobile-first Modal Content */}
        <div className="relative bg-white w-full h-full sm:h-auto sm:max-w-4xl sm:max-h-[90vh] sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Enhanced Header */}
          <div className="flex-shrink-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <SDGIcon sdg={sdg} size="lg" className="flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-navy mb-2 leading-tight">
                    ODS {sdg}: {sdgDetail.title}
                  </h2>
                  <p className="text-navy/70 text-sm sm:text-base md:text-lg leading-relaxed">
                    {sdgDetail.description}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors touch-manipulation"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Enhanced Tab Navigation */}
          <div className="flex-shrink-0 bg-gray-50 border-b border-gray-200 px-4 sm:px-6 py-3">
            <nav className="flex gap-1 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-shrink-0 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap touch-manipulation min-h-[48px]
                    ${activeTab === tab.id
                      ? 'bg-white text-navy shadow-sm border border-gray-200'
                      : 'text-gray-600 hover:text-navy hover:bg-white/70'
                    }
                  `}
                >
                  <span className="text-base">{tab.icon}</span>
                  <span className="hidden xs:inline">{tab.label}</span>
                  <span className="xs:hidden">{tab.shortLabel}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Enhanced Content Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 sm:px-6 py-6">
              {renderTabContent()}
            </div>
          </div>

          {/* Enhanced Footer */}
          <div className="flex-shrink-0 bg-gray-50 border-t border-gray-200 px-4 sm:px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>Fonte: Agenda 2030 - Nações Unidas</span>
              </div>
              <Button
                variant="primary"
                onClick={onClose}
                className="w-full sm:w-auto px-8 min-h-[48px]"
              >
                Fechar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
}; 