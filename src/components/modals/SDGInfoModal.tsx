import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../ui';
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
    { id: 'overview' as TabType, label: 'Visão Geral', shortLabel: 'Geral', icon: '📋' },
    { id: 'targets' as TabType, label: 'Metas', shortLabel: 'Metas', icon: '🎯' },
    { id: 'context' as TabType, label: 'Contexto', shortLabel: 'Contexto', icon: '🌍' },
    { id: 'related' as TabType, label: 'ODSs Relacionados', shortLabel: 'Relacionados', icon: '🔗' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Descrição</h3>
              <p className="text-primary-700 leading-relaxed mb-4">
                {sdgDetail.fullDescription}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Principais Indicadores</h3>
              <ul className="space-y-2">
                {sdgDetail.keyIndicators.map((indicator, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary-500 rounded-full mt-3"></div>
                    <span className="text-primary-700">{indicator}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Setores Relevantes</h3>
              <div className="flex flex-wrap gap-2">
                {sdgDetail.relevantSectors.map((sector, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'targets':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Metas Principais</h3>
              <div className="space-y-4">
                {sdgDetail.targets.map((target, index) => (
                  <div key={index} className="bg-primary-50 rounded-lg p-4 border-l-4 border-primary-500">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <p className="text-primary-800 leading-relaxed">{target}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">Agenda 2030</h4>
                  <p className="text-blue-800 text-sm leading-relaxed">
                    Estas metas fazem parte da Agenda 2030 para o Desenvolvimento Sustentável, 
                    adotada por todos os Estados-Membros das Nações Unidas em 2015.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'context':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Contexto Brasileiro</h3>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-green-800 leading-relaxed">{sdgDetail.brazilianContext}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-3">Progresso Global</h3>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-blue-800 leading-relaxed">{sdgDetail.globalProgress}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-red-900 mb-3">Principais Desafios</h3>
                <div className="space-y-2">
                  {sdgDetail.challenges.map((challenge, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                      <span className="text-red-700 text-sm">{challenge}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-green-900 mb-3">Oportunidades</h3>
                <div className="space-y-2">
                  {sdgDetail.opportunities.map((opportunity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-3"></div>
                      <span className="text-green-700 text-sm">{opportunity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'related':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-4">ODSs Relacionados</h3>
              <p className="text-primary-600 mb-6">
                Os Objetivos de Desenvolvimento Sustentável são interconectados. 
                Este ODS está diretamente relacionado aos seguintes objetivos:
              </p>
            </div>

            {relatedSDGs.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedSDGs.map((relatedSDG) => (
                  <button
                    key={relatedSDG.number}
                    onClick={() => handleSdgClick(relatedSDG.number)}
                    className="bg-white border border-primary-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all duration-200 cursor-pointer text-left w-full group"
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <SDGIcon sdg={relatedSDG.number} size="sm" />
                      <div className="flex-1">
                        <h4 className="font-medium text-primary-900 text-sm group-hover:text-primary-700">
                          ODS {relatedSDG.number}
                        </h4>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-xs text-primary-600 leading-tight mb-2 group-hover:text-primary-500">
                      {relatedSDG.title}
                    </p>
                    <p className="text-xs text-primary-500 leading-relaxed group-hover:text-primary-400">
                      {relatedSDG.description}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-primary-500">Nenhum ODS relacionado encontrado.</p>
              </div>
            )}

            <div className="bg-primary-50 rounded-xl p-6 mt-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-900 mb-2">Abordagem Integrada</h4>
                  <p className="text-primary-700 text-sm leading-relaxed">
                    Para maximizar o impacto, projetos devem considerar como suas ações 
                    podem contribuir para múltiplos ODSs simultaneamente, criando sinergias 
                    e evitando trade-offs negativos.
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

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-primary-900/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-primary-200 px-6 sm:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 pr-8">
              <SDGIcon sdg={sdg} size="xl" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary-900 mb-1">
                  ODS {sdg}: {sdgDetail.title}
                </h2>
                <p className="text-primary-600 text-lg">
                  {sdgDetail.description}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 text-primary-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              aria-label="Fechar modal"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="mt-6">
            <nav className="flex space-x-1 bg-primary-100 rounded-lg p-1 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-shrink-0 flex items-center justify-center space-x-1 sm:space-x-2 py-2 px-2 sm:px-3 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap
                    ${activeTab === tab.id
                      ? 'bg-white text-primary-900 shadow-sm'
                      : 'text-primary-600 hover:text-primary-900 hover:bg-primary-50'
                    }
                  `}
                >
                  <span>{tab.icon}</span>
                  <span className="hidden xs:inline">{tab.label}</span>
                  <span className="xs:hidden">{tab.shortLabel}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 sm:px-8 py-6">
            {renderTabContent()}
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 bg-white border-t border-primary-200 px-6 sm:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-primary-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span>Fonte: Agenda 2030 - Nações Unidas</span>
            </div>
            <Button
              variant="primary"
              onClick={onClose}
              className="w-full sm:w-auto px-6"
            >
              Fechar
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}; 