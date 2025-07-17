import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { sdgSchema, type SDGData } from '../../lib/validators/project-schema';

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
    setFormData, 
    setErrors 
  } = useProjectFormStore();

  // React Hook Form with Zod validation
  const {
    handleSubmit,
    formState: { errors: formErrors, isValid },
    setValue,
    getValues,
    watch,
    reset
  } = useForm<SDGData>({
    resolver: zodResolver(sdgSchema),
    mode: 'onBlur',
    defaultValues: {
      sdgs: formData.sdgs || []
    }
  });

  useEffect(() => {
    const hasProjectData = formData.sdgs && formData.sdgs.length > 0;
    if (hasProjectData) {
      reset({
        sdgs: formData.sdgs
      });
    }
  }, [formData.sdgs, reset]);

  // Convert React Hook Form errors to store format
  useEffect(() => {
    const errorMessages: Record<string, string> = {};
    Object.keys(formErrors).forEach(key => {
      const error = formErrors[key as keyof SDGData];
      if (error) {
        errorMessages[key] = error.message || 'Campo inválido';
      }
    });
    setErrors(errorMessages);
  }, [formErrors, setErrors]);

  const handleSDGToggle = (sdgValue: string) => {
    const currentSDGs = getValues('sdgs') || [];
    const newSDGs = currentSDGs.includes(sdgValue)
      ? currentSDGs.filter(s => s !== sdgValue)
      : [...currentSDGs, sdgValue];
    
    setValue('sdgs', newSDGs, { shouldValidate: true });
  };

  const onSubmit = (data: SDGData) => {
    // Save to store
    setFormData(data);
    
    // Clear errors
    setErrors({});
    
    // Proceed to next step
    onNext();
  };

  const currentSDGs = watch('sdgs') || [];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleSDGToggle(sdg.value)}
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSDGToggle(sdg.value)}
                    className="mr-3"
                  />
                  <span className="text-sm">{sdg.label}</span>
                </div>
              </div>
            );
          })}
        </div>
        
        {formErrors.sdgs && (
          <p className="mt-2 text-sm text-red-600">
            {formErrors.sdgs.message}
          </p>
        )}
        
        <p className="mt-2 text-sm text-gray-500">
          Selecionados: {currentSDGs.length}/5
        </p>
      </div>

      <div className="flex justify-between pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
        >
          Anterior
        </Button>
        
        <Button
          type="submit"
          disabled={!isValid}
          className={!isValid ? 'opacity-50 cursor-not-allowed' : ''}
        >
          Próximo
        </Button>
      </div>
    </form>
  );
});

Step3_SDGSelection.displayName = 'Step3_SDGSelection';

export default Step3_SDGSelection; 