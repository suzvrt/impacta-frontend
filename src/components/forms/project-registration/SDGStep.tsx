import React from 'react';
import { Card } from '../../ui/Card';
import { designSystem } from '../../../styles/components';
import { SDGMultiSelect } from '../../common/SDGMultiSelect';
import { StepComponentProps } from './types';
import { FieldError } from './FieldError';

interface SDGStepProps extends StepComponentProps {
  onSDGsChange: (sdgs: string[]) => void;
}

const SDGStep: React.FC<SDGStepProps> = ({ 
  formData, 
  errors, 
  touched, 
  onSDGsChange,
  onMarkFieldAsTouched
}) => {
  // Available SDGs 1-17
  const availableSDGs = Array.from({ length: 17 }, (_, i) => (i + 1).toString());

  const handleSDGChange = (selectedSDGs: string[]) => {
    onSDGsChange(selectedSDGs);
    onMarkFieldAsTouched('sdgs');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className={designSystem.heading.h2}>
          Objetivos de Desenvolvimento Sustentável
        </h2>
        <p className={designSystem.heading.body}>
          Selecione os ODS aos quais seu projeto contribui diretamente. 
          Escolha apenas aqueles que são genuinamente impactados pelo seu projeto.
        </p>
      </div>

      {/* SDG Selection Card */}
      <Card className={`${designSystem.card.base} ${designSystem.card.padding.lg}`}>
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className={designSystem.heading.h4}>
              Seleção de ODS *
            </h3>
            <p className={`${designSystem.heading.caption} text-gray-600`}>
              Selecione entre 1 e 5 Objetivos de Desenvolvimento Sustentável que melhor 
              representam o impacto do seu projeto. Seja específico - é melhor escolher 
              poucos ODS com alto impacto do que muitos com baixo impacto.
            </p>
          </div>

          <div className="space-y-4">
            <SDGMultiSelect
              label=""
              selectedSDGs={formData.sdgs}
              onChange={handleSDGChange}
              availableSDGs={availableSDGs}
            />
            
            <FieldError field="sdgs" errors={errors} touched={touched} />
          </div>

          {/* Selected SDGs Summary */}
          {formData.sdgs.length > 0 && (
            <div className="bg-impact-50 border border-impact-200 rounded-xl p-4 space-y-3">
              <h4 className={`${designSystem.heading.h5} text-impact-800`}>
                ODS Selecionados ({formData.sdgs.length})
              </h4>
              <div className="text-sm text-impact-700">
                {formData.sdgs.length === 1 && (
                  <p>Seu projeto contribui para <strong>1 Objetivo</strong> de Desenvolvimento Sustentável.</p>
                )}
                {formData.sdgs.length > 1 && (
                  <p>Seu projeto contribui para <strong>{formData.sdgs.length} Objetivos</strong> de Desenvolvimento Sustentável.</p>
                )}
                <p className="mt-2 text-xs text-impact-600">
                  Projetos com múltiplos ODS demonstram impacto amplo e interconectado, 
                  aumentando suas chances de aprovação e financiamento.
                </p>
              </div>
            </div>
          )}

          {/* Guidance */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
            <h4 className={`${designSystem.heading.h5} text-blue-800`}>
              Dicas para Seleção
            </h4>
            <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
              <li><strong>Seja específico:</strong> Escolha apenas ODS com impacto direto e mensurável</li>
              <li><strong>Qualidade {'>'} Quantidade:</strong> 2-3 ODS bem justificados são melhores que muitos vagos</li>
              <li><strong>Considere impactos secundários:</strong> Alguns projetos geram benefícios indiretos em outros ODS</li>
              <li><strong>Pense em indicadores:</strong> Como você medirá o progresso em cada ODS selecionado?</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SDGStep; 