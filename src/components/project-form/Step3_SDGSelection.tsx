import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';

// SDG options
const SDG_OPTIONS = [
  { value: '1', label: 'ODS 1: Erradicação da Pobreza' },
  { value: '2', label: 'ODS 2: Fome Zero e Agricultura Sustentável' },
  { value: '3', label: 'ODS 3: Saúde e Bem-Estar' },
  { value: '4', label: 'ODS 4: Educação de Qualidade' },
  { value: '5', label: 'ODS 5: Igualdade de Gênero' },
  { value: '6', label: 'ODS 6: Água Potável e Saneamento' },
  { value: '7', label: 'ODS 7: Energia Limpa e Acessível' },
  { value: '8', label: 'ODS 8: Trabalho Decente e Crescimento Econômico' },
  { value: '9', label: 'ODS 9: Indústria, Inovação e Infraestrutura' },
  { value: '10', label: 'ODS 10: Redução das Desigualdades' },
  { value: '11', label: 'ODS 11: Cidades e Comunidades Sustentáveis' },
  { value: '12', label: 'ODS 12: Consumo e Produção Responsáveis' },
  { value: '13', label: 'ODS 13: Ação Contra a Mudança Global do Clima' },
  { value: '14', label: 'ODS 14: Vida na Água' },
  { value: '15', label: 'ODS 15: Vida Terrestre' },
  { value: '16', label: 'ODS 16: Paz, Justiça e Instituições Eficazes' },
  { value: '17', label: 'ODS 17: Parcerias e Meios de Implementação' }
];

interface Step3SDGSelectionProps {
  onNext: () => void;
  onBack: () => void;
}

const Step3_SDGSelection = memo(({ onNext, onBack }: Step3SDGSelectionProps) => {
  // Zustand store
  const { 
    formData, 
    updateFormField
  } = useProjectFormStore();

  // Form validation hook
  const {
    isValid,
    getFieldError,
    markFieldAsTouched
  } = useFormValidation({ 
    step: 3, 
    validateOnChange: false, 
    validateOnBlur: true 
  });

  // Handle SDG toggle
  const handleSDGToggle = useCallback((sdgValue: string) => {
    const currentSDGs = formData.sdgs || [];
    const newSDGs = currentSDGs.includes(sdgValue)
      ? currentSDGs.filter(s => s !== sdgValue)
      : [...currentSDGs, sdgValue];
    
    updateFormField('sdgs', newSDGs);
    // Mark as touched when user interacts with SDGs
    markFieldAsTouched('sdgs');
  }, [formData.sdgs, updateFormField, markFieldAsTouched]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    if (isValid) {
      onNext();
    }
  }, [isValid, onNext]);

  // Mark SDGs as touched on mount if they have values
  useEffect(() => {
    if (formData.sdgs && formData.sdgs.length > 0) {
      markFieldAsTouched('sdgs');
    }
  }, [formData.sdgs, markFieldAsTouched]);

  const currentSDGs = formData.sdgs || [];
  const sdgError = getFieldError('sdgs');

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Objetivos de Desenvolvimento Sustentável (ODS)
      </h3>
      
      <div>
        <p className="text-sm text-gray-600 mb-4">
          Selecione de 1 a 5 ODS que mais se relacionam com seu projeto:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SDG_OPTIONS.map((sdg) => {
            const isSelected = currentSDGs.includes(sdg.value);
            return (
              <div
                key={sdg.value}
                className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-impacta-500 bg-impacta-50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                } ${designSystem.microInteractions.buttonHover} ${designSystem.touchOptimization.touchMinimum}`}
                onClick={() => handleSDGToggle(sdg.value)}
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSDGToggle(sdg.value)}
                    className="mr-3 w-4 h-4 text-impacta-500 rounded focus:ring-impacta-500"
                  />
                  <span className="text-sm text-gray-700">{sdg.label}</span>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Error Message and Counter */}
        <div className="mt-4 flex justify-between items-start">
          {/* Left side - Error Message */}
          <div className="flex-1">
            {sdgError && (
              <p className="text-sm text-red-600 flex items-center">
                <svg 
                  className="w-4 h-4 mr-1 flex-shrink-0" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
                {sdgError}
              </p>
            )}
          </div>
          
          {/* Right side - Counter */}
          <div className="text-sm text-gray-500 ml-4 flex-shrink-0">
            Selecionados: {currentSDGs.length}/5
          </div>
        </div>
        
        <p className="text-xs text-gray-500 mt-2">
          Selecione pelo menos 1 ODS e no máximo 5 para manter o foco do projeto.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
        >
          Anterior
        </Button>
        
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid}
          className={!isValid ? 'opacity-50 cursor-not-allowed' : ''}
        >
          Próximo
        </Button>
      </div>

      {/* Validation Summary */}
      {!isValid && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm text-red-800 font-medium">Correções necessárias:</p>
              <p className="text-sm text-red-700 mt-1">
                Selecione pelo menos 1 ODS relevante para seu projeto para continuar.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

Step3_SDGSelection.displayName = 'Step3_SDGSelection';

export default Step3_SDGSelection;