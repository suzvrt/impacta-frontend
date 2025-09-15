import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput } from '../ui/ValidatedInput';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';

interface Step4TargetAudienceProps {
  onNext: () => void;
  onBack: () => void;
}

const Step4_TargetAudience = memo(({ onNext, onBack }: Step4TargetAudienceProps) => {
  // Zustand store
  const { 
    formData, 
    updateFormField,
    addIndicator,
    removeIndicator,
    updateIndicator
  } = useProjectFormStore();

  // Form validation hook
  const {
    isValid,
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched,
    clearFieldError
  } = useFormValidation({ 
    step: 4, 
    validateOnChange: false, 
    validateOnBlur: true 
  });

  // Handle field changes
  const handleInputChange = useCallback((fieldName: string, value: any) => {
    updateFormField(fieldName as keyof typeof formData, value);
    // Mark as touched but don't validate yet
    markFieldAsTouched(fieldName);
  }, [updateFormField, markFieldAsTouched]);

  const handleInputBlur = useCallback((fieldName: string, value: any) => {
    handleFieldBlur(fieldName, value);
  }, [handleFieldBlur]);

  // Handle success indicators
  const handleIndicatorChange = useCallback((index: number, value: string) => {
    updateIndicator(index, value);
    // Mark as touched but don't validate yet
    markFieldAsTouched(`success_indicators.${index}`);
  }, [updateIndicator, markFieldAsTouched]);

  const handleIndicatorBlur = useCallback((index: number, value: string) => {
    handleFieldBlur(`success_indicators.${index}`, value);
  }, [handleFieldBlur]);

  const handleAddIndicator = useCallback(() => {
    addIndicator();
  }, [addIndicator]);

  const handleRemoveIndicator = useCallback((index: number) => {
    removeIndicator(index);
    clearFieldError(`success_indicators.${index}`);
  }, [removeIndicator, clearFieldError]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    if (isValid) {
      onNext();
    }
  }, [isValid, onNext]);

  // Mark all fields as touched on mount if they have values
  useEffect(() => {
    const fieldsToTouch = [
      'target_audience_profile',
      'estimated_beneficiaries',
      'start_date',
      'end_date',
      'duration_months',
      'timeline_description'
    ];

    fieldsToTouch.forEach(field => {
      if (formData[field as keyof typeof formData]) {
        markFieldAsTouched(field);
      }
    });

    // Mark success indicators as touched if they exist
    formData.success_indicators.forEach((_, index) => {
      if (formData.success_indicators[index]) {
        markFieldAsTouched(`success_indicators.${index}`);
      }
    });
  }, [formData, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Público-Alvo e Cronograma
      </h3>
      
      {/* Target Audience Profile */}
      <ValidatedInput
        label="Perfil do Público-Alvo"
        type="textarea"
        name="target_audience_profile"
        value={formData.target_audience_profile}
        placeholder="Descreva o perfil do público-alvo beneficiado pelo projeto. Ex: jovens de 15-24 anos, mulheres em situação de vulnerabilidade, comunidades rurais, etc."
        rows={4}
        required
        error={getFieldError('target_audience_profile')}
        helperText="Descreva quem será beneficiado pelo projeto (idade, gênero, localização, situação socioeconômica, etc.)"
        showCharCount
        maxLength={1000}
        onChange={(e) => handleInputChange('target_audience_profile', e.target.value)}
        onBlur={(e) => handleInputBlur('target_audience_profile', e.target.value)}
      />

      {/* Estimated Beneficiaries */}
      <ValidatedInput
        label="Número Estimado de Beneficiários"
        type="number"
        name="estimated_beneficiaries"
        value={formData.estimated_beneficiaries?.toString() || ''}
        placeholder="Ex: 500"
        required
        min={1}
        max={10000000}
        step="1"
        error={getFieldError('estimated_beneficiaries')}
        helperText="Quantas pessoas serão diretamente beneficiadas pelo projeto?"
        onChange={(e) => handleInputChange('estimated_beneficiaries', parseInt(e.target.value) || 0)}
        onBlur={(e) => handleInputBlur('estimated_beneficiaries', parseInt(e.target.value) || 0)}
      />

      {/* Project Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ValidatedInput
          label="Data de Início"
          type="date"
          name="start_date"
          value={formData.start_date}
          required
          error={getFieldError('start_date')}
          helperText="Quando o projeto começará?"
          onChange={(e) => handleInputChange('start_date', e.target.value)}
          onBlur={(e) => handleInputBlur('start_date', e.target.value)}
        />

        <ValidatedInput
          label="Data de Término"
          type="date"
          name="end_date"
          value={formData.end_date}
          required
          error={getFieldError('end_date')}
          helperText="Quando o projeto terminará?"
          onChange={(e) => handleInputChange('end_date', e.target.value)}
          onBlur={(e) => handleInputBlur('end_date', e.target.value)}
        />
      </div>

      {/* Duration (Optional) */}
      <ValidatedInput
        label="Duração em Meses (Opcional)"
        type="number"
        name="duration_months"
        value={formData.duration_months?.toString() || ''}
        placeholder="Ex: 12"
        min={1}
        max={120}
        step="1"
        error={getFieldError('duration_months')}
        helperText="Duração total do projeto em meses (será calculada automaticamente se não informado)"
        onChange={(e) => handleInputChange('duration_months', parseInt(e.target.value) || undefined)}
        onBlur={(e) => handleInputBlur('duration_months', parseInt(e.target.value) || undefined)}
      />

      {/* Timeline Description (Optional) */}
      <ValidatedInput
        label="Descrição do Cronograma (Opcional)"
        type="textarea"
        name="timeline_description"
        value={formData.timeline_description}
        placeholder="Descreva as principais fases e marcos do projeto ao longo do tempo"
        rows={3}
        maxLength={500}
        error={getFieldError('timeline_description')}
        helperText="Descreva as principais fases do projeto e quando acontecerão"
        showCharCount
        onChange={(e) => handleInputChange('timeline_description', e.target.value)}
        onBlur={(e) => handleInputBlur('timeline_description', e.target.value)}
      />

      {/* Success Indicators */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Indicadores de Sucesso <span className="text-red-500">*</span>
        </label>
        <p className="text-sm text-gray-500 mb-4">
          Descreva como será medido o sucesso do projeto
        </p>
        
        {formData.success_indicators.map((indicator, index) => (
          <div key={index} className="flex items-start space-x-2 mb-3">
            <div className="flex-1">
              <ValidatedInput
                name={`success_indicators.${index}`}
                value={indicator}
                placeholder={`Indicador ${index + 1}: Ex: 80% dos beneficiários conseguirão emprego em 6 meses`}
                error={getFieldError(`success_indicators.${index}`)}
                showCharCount
                minLength={10}
                onChange={(e) => handleIndicatorChange(index, e.target.value)}
                onBlur={(e) => handleIndicatorBlur(index, e.target.value)}
              />
            </div>
            {formData.success_indicators.length > 1 && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => handleRemoveIndicator(index)}
                className="mt-2 px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Remover
              </Button>
            )}
          </div>
        ))}
        
        {/* Array-level error for success indicators */}
        {getFieldError('success_indicators') && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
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
            {getFieldError('success_indicators')}
          </p>
        )}
        
        <Button
          type="button"
          variant="outline"
          size="small"
          onClick={handleAddIndicator}
          className="mt-2"
          disabled={formData.success_indicators.length >= 10}
        >
          Adicionar Indicador
        </Button>
        
        <p className="text-xs text-gray-500 mt-1">
          Mínimo 1, máximo 10 indicadores. Cada indicador deve ter pelo menos 10 caracteres.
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
                Preencha todos os campos obrigatórios e corrija os erros destacados para continuar.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

Step4_TargetAudience.displayName = 'Step4_TargetAudience';

export default Step4_TargetAudience;