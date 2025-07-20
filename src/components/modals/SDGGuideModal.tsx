import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../ui';
import { SDGIcon, sdgTitles } from '../sdg/SDGIcon';
import { SDGInfoModal } from './SDGInfoModal';

interface SDGGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SDGGuideModal = ({ isOpen, onClose }: SDGGuideModalProps) => {
  const [selectedSDGForInfo, setSelectedSDGForInfo] = useState<number | null>(null);
  const [isSDGInfoModalOpen, setIsSDGInfoModalOpen] = useState(false);

  if (!isOpen) return null;

  const allSDGs = Array.from({ length: 17 }, (_, i) => i + 1);

  const handleSDGClick = (sdg: number) => {
    setSelectedSDGForInfo(sdg);
    setIsSDGInfoModalOpen(true);
  };

  const closeSDGInfoModal = () => {
    setIsSDGInfoModalOpen(false);
    setSelectedSDGForInfo(null);
  };

  const closeMainModal = () => {
    // Close any open SDG info modal first
    if (isSDGInfoModalOpen) {
      closeSDGInfoModal();
    }
    onClose();
  };

  return createPortal(
    <>
      <div className="fixed inset-0 z-[9998] bg-primary-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4">
        {/* Mobile-first Modal Content */}
        <div className="relative bg-white w-full h-full sm:h-auto sm:max-w-6xl sm:max-h-[95vh] sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Enhanced Header */}
          <div className="flex-shrink-0 bg-white border-b border-primary-200 px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0 pr-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-900 mb-2 leading-tight">
                  Objetivos de Desenvolvimento Sustentável
                </h2>
                <p className="text-primary-600 text-sm sm:text-base md:text-lg leading-relaxed">
                  Guia completo dos 17 ODSs da Agenda 2030
                </p>
              </div>
              <button
                onClick={closeMainModal}
                className="flex-shrink-0 p-3 text-primary-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors touch-manipulation"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Enhanced Content Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 sm:px-6 py-6 space-y-8">
              {/* Introduction */}
              <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-6 border border-primary-100">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-500 text-white rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary-900 mb-3">O que são os ODSs?</h3>
                    <div className="text-primary-800 leading-relaxed space-y-3">
                      <p>
                        Os <strong>Objetivos de Desenvolvimento Sustentável (ODSs)</strong> são uma coleção de 17 objetivos globais 
                        estabelecidos pela Organização das Nações Unidas em 2015 como parte da Agenda 2030 para o Desenvolvimento Sustentável.
                      </p>
                      <p>
                        Estes objetivos abordam os principais desafios globais que enfrentamos, incluindo aqueles relacionados à 
                        <strong> pobreza, desigualdade, mudanças climáticas, degradação ambiental, paz e justiça</strong>.
                      </p>
                      <p>
                        Os ODSs fornecem uma estrutura compartilhada para a paz e prosperidade das pessoas e do planeta, 
                        agora e no futuro, e são interconectados - o progresso em um objetivo pode levar ao progresso em outros.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Facts */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-green-50 rounded-lg p-5 border border-green-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold">17</span>
                    </div>
                    <h4 className="font-semibold text-green-900">Objetivos</h4>
                  </div>
                  <p className="text-green-800 text-sm">
                    17 objetivos interconectados que abordam os principais desafios do desenvolvimento sustentável.
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-5 border border-blue-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold">169</span>
                    </div>
                    <h4 className="font-semibold text-blue-900">Metas</h4>
                  </div>
                  <p className="text-blue-800 text-sm">
                    169 metas específicas que detalham como alcançar cada objetivo até 2030.
                  </p>
                </div>

                <div className="bg-purple-50 rounded-lg p-5 border border-purple-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-purple-500 text-white rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold">2030</span>
                    </div>
                    <h4 className="font-semibold text-purple-900">Meta</h4>
                  </div>
                  <p className="text-purple-800 text-sm">
                    Prazo estabelecido para alcançar todos os objetivos da Agenda 2030.
                  </p>
                </div>
              </div>

              {/* SDGs Grid */}
              <div>
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-primary-900 mb-2 sm:mb-0">
                    Conheça os 17 ODSs
                  </h3>
                  <p className="text-sm text-primary-600 sm:hidden">
                    Clique em qualquer ODS para saber mais detalhes
                  </p>
                  <div className="hidden sm:flex sm:items-center sm:justify-between">
                    <div></div>
                    <p className="text-sm text-primary-600">
                      Clique em qualquer ODS para saber mais detalhes
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {allSDGs.map((sdg) => (
                    <button
                      key={sdg}
                      onClick={() => handleSDGClick(sdg)}
                      className="group bg-white border border-primary-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 text-left"
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <SDGIcon sdg={sdg} size="md" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-primary-900 text-sm group-hover:text-primary-700">
                            ODS {sdg}
                          </h4>
                        </div>
                        <div className="flex-shrink-0">
                          <svg className="w-4 h-4 text-primary-400 group-hover:text-primary-600 transition-colors" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-xs text-primary-700 leading-tight group-hover:text-primary-600">
                        {sdgTitles[sdg]}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Call to Action */}
              <div className="bg-gradient-to-r from-primary-500 to-blue-500 rounded-xl p-6 text-white">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2">Transforme o conhecimento em ação</h4>
                    <p className="text-white/90 leading-relaxed">
                      Os ODSs não são apenas objetivos globais - eles são um chamado à ação para todos nós. 
                      Explore cada objetivo para descobrir como você e sua organização podem contribuir 
                      para um futuro mais sustentável e equitativo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Footer */}
          <div className="flex-shrink-0 bg-gray-50 border-t border-gray-200 px-4 sm:px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                <span>Fonte: Agenda 2030 - Organização das Nações Unidas</span>
              </div>
              <Button
                variant="primary"
                onClick={closeMainModal}
                className="w-full sm:w-auto px-8 min-h-[48px]"
              >
                Fechar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* SDG Info Modal */}
      <SDGInfoModal
        isOpen={isSDGInfoModalOpen}
        sdg={selectedSDGForInfo}
        onClose={closeSDGInfoModal}
        onSdgChange={(newSdg) => {
          setSelectedSDGForInfo(newSdg);
        }}
      />
    </>,
    document.body
  );
}; 