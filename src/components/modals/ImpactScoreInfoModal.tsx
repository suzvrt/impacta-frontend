import React from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { Button } from '../ui/Button';
import { ImpactScoreBar } from '../ui/ImpactScoreBar';

import { messages } from '../../i18n/messages';

interface ImpactScoreInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImpactScoreInfoModal: React.FC<ImpactScoreInfoModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-primary-900/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[95vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-primary-200 px-6 sm:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 pr-8">
              <div className="w-10 h-10 rounded-xl bg-impact-500 text-white flex items-center justify-center">
                <InformationCircleIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary-900 mb-1">
                  {messages.projectDetails.impactScore}
                </h2>
                <p className="text-primary-600 text-lg">
                  Como calculamos o potencial de impacto dos projetos
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 text-primary-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              aria-label="Fechar modal"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 sm:px-8 py-6 space-y-6">
            {/* What is Impact Score */}
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-3">O que é a Pontuação de Impacto?</h3>
              <p className="text-primary-700 leading-relaxed mb-4">
                A Pontuação de Impacto é uma medida de 0 a 100 que avalia o potencial de impacto social e ambiental de um projeto. 
                Quanto maior a pontuação, maior o potencial do projeto de gerar mudanças positivas na sociedade.
              </p>
            </div>

            {/* Score Ranges */}
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Faixas de Pontuação</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <ImpactScoreBar score={90} size="sm" showText={true} showLabel={false} />
                  </div>
                  <div>
                    <span className="font-semibold text-impact-700">81-100: Excelente</span>
                    <p className="text-primary-600 text-sm">
                      Projetos com altíssimo potencial de impacto
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <ImpactScoreBar score={70} size="sm" showText={true} showLabel={false} />
                  </div>
                  <div>
                    <span className="font-semibold text-green-700">61-80: Bom</span>
                    <p className="text-primary-600 text-sm">
                      Projetos com bom potencial de impacto
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <ImpactScoreBar score={45} size="sm" showText={true} showLabel={false} />
                  </div>
                  <div>
                    <span className="font-semibold text-amber-700">31-60: Médio</span>
                    <p className="text-primary-600 text-sm">
                      Projetos com potencial moderado de impacto
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <ImpactScoreBar score={20} size="sm" showText={true} showLabel={false} />
                  </div>
                  <div>
                    <span className="font-semibold text-red-700">0-30: Baixo</span>
                    <p className="text-primary-600 text-sm">
                      Projetos em desenvolvimento ou com informações limitadas
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Factors */}
            <div>
              <h3 className="text-xl font-semibold text-primary-900 mb-4">Como é Calculado?</h3>
              <div className="bg-primary-50 rounded-xl p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary-800">Beneficiários</span>
                      <span className="text-sm font-semibold text-primary-900">30%</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Número de pessoas impactadas pelo projeto
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary-800">Completude</span>
                      <span className="text-sm font-semibold text-primary-900">20%</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Qualidade e completude das informações do projeto
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary-800">ODS</span>
                      <span className="text-sm font-semibold text-primary-900">20%</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Alinhamento aos Objetivos de Desenvolvimento Sustentável
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary-800">Eficiência</span>
                      <span className="text-sm font-semibold text-primary-900">20%</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Beneficiários alcançados por valor investido
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary-800">Status</span>
                      <span className="text-sm font-semibold text-primary-900">10%</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Estado atual do projeto (ativo, aprovado, etc.)
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary-800">Área de Impacto</span>
                      <span className="text-sm font-semibold text-primary-900">Multiplicador</span>
                    </div>
                    <p className="text-primary-600 text-sm">
                      Prioridade social da área (educação, saúde, etc.)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Note */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <InformationCircleIcon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-800 mb-1">Importante</h4>
                  <p className="text-amber-700 text-sm leading-relaxed">
                    A pontuação é calculada automaticamente e atualizada quando as informações do projeto são modificadas. 
                    É uma ferramenta para comparar projetos e identificar oportunidades de alto impacto.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 bg-white border-t border-primary-200 px-6 sm:px-8 py-4">
          <div className="flex justify-end">
            <Button
              variant="primary"
              onClick={onClose}
              className="px-6"
            >
              Entendi
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}; 