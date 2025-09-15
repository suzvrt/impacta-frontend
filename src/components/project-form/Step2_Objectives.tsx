import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput } from '../ui';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';

interface Step2ObjectivesProps {
  onNext: () => void;
  onBack: () => void;
}

const Step2_Objectives = memo(({ onNext, onBack }: Step2ObjectivesProps) => {
  // Zustand store
  const { 
    formData, 
    updateFormField,
    addObjective,
    removeObjective,
    updateObjective
  } = useProjectFormStore();

  // Form validation hook
  const {
    isValid,
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched,
    clearFieldError
  } = useFormValidation({ 
    step: 2, 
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

  // Handle specific objectives
  const handleObjectiveChange = useCallback((index: number, value: string) => {
    updateObjective(index, value);
    // Mark as touched but don't validate yet
    markFieldAsTouched(`specific_objectives.${index}`);
  }, [updateObjective, markFieldAsTouched]);

  const handleObjectiveBlur = useCallback((index: number, value: string) => {
    handleFieldBlur(`specific_objectives.${index}`, value);
  }, [handleFieldBlur]);

  const handleAddObjective = useCallback(() => {
    addObjective();
  }, [addObjective]);

  const handleRemoveObjective = useCallback((index: number) => {
    removeObjective(index);
    clearFieldError(`specific_objectives.${index}`);
  }, [removeObjective, clearFieldError]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    if (isValid) {
      onNext();
    }
  }, [isValid, onNext]);

  // Mark all fields as touched on mount if they have values
  useEffect(() => {
    const fieldsToTouch = [
      'general_objective',
      'full_description',
      'methodology'
    ];

    fieldsToTouch.forEach(field => {
      if (formData[field as keyof typeof formData]) {
        markFieldAsTouched(field);
      }
    });

    // Mark specific objectives as touched if they exist
    formData.specific_objectives.forEach((_, index) => {
      if (formData.specific_objectives[index]) {
        markFieldAsTouched(`specific_objectives.${index}`);
      }
    });
  }, [formData, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Objetivos do Projeto
      </h3>
      
      {/* General Objective */}
      <ValidatedInput
        label="Objetivo Geral"
        type="textarea"
        name="general_objective"
        value={formData.general_objective}
        placeholder="Descreva o objetivo geral do seu projeto. Ex: Reduzir a evasão escolar em comunidades rurais"
        rows={3}
        required
        error={getFieldError('general_objective')}
        helperText="Qual é o objetivo principal que seu projeto pretende alcançar?"
        showCharCount
        minLength={20}
        onChange={(e) => handleInputChange('general_objective', e.target.value)}
        onBlur={(e) => handleInputBlur('general_objective', e.target.value)}
      />

      {/* Specific Objectives */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Objetivos Específicos <span className="text-red-500">*</span>
        </label>
        <p className="text-sm text-gray-500 mb-4">
          Descreva os objetivos específicos que contribuem para o objetivo geral
        </p>
        
        {formData.specific_objectives.map((objective, index) => (
          <div key={index} className="flex items-start space-x-2 mb-3">
            <div className="flex-1">
              <ValidatedInput
                name={`specific_objectives.${index}`}
                value={objective}
                placeholder={`Objetivo específico ${index + 1}: Ex: Capacitar 100 professores em metodologias ativas`}
                error={getFieldError(`specific_objectives.${index}`)}
                showCharCount
                minLength={10}
                onChange={(e) => handleObjectiveChange(index, e.target.value)}
                onBlur={(e) => handleObjectiveBlur(index, e.target.value)}
              />
            </div>
            {formData.specific_objectives.length > 1 && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => handleRemoveObjective(index)}
                className="mt-2 px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Remover
              </Button>
            )}
          </div>
        ))}
        
        {/* Array-level error for specific objectives */}
        {getFieldError('specific_objectives') && (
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
            {getFieldError('specific_objectives')}
          </p>
        )}
        
        <Button
          type="button"
          variant="outline"
          size="small"
          onClick={handleAddObjective}
          className="mt-2"
          disabled={formData.specific_objectives.length >= 10}
        >
          Adicionar Objetivo
        </Button>
        
        <p className="text-xs text-gray-500 mt-1">
          Mínimo 1, máximo 10 objetivos. Cada objetivo deve ter pelo menos 10 caracteres.
        </p>
      </div>

      {/* Full Description */}
      <ValidatedInput
        label="Descrição Completa"
        type="textarea"
        name="full_description"
        value={formData.full_description}
        placeholder="Descreva detalhadamente seu projeto, incluindo contexto, justificativa, público-alvo, atividades principais, resultados esperados e impacto"
        rows={4}
        required
        error={getFieldError('full_description')}
        helperText="Descreva seu projeto de forma completa e detalhada"
        showCharCount
        minLength={100}
        onChange={(e) => handleInputChange('full_description', e.target.value)}
        onBlur={(e) => handleInputBlur('full_description', e.target.value)}
      />

      {/* Methodology */}
      <ValidatedInput
        label="Metodologia"
        type="textarea"
        name="methodology"
        value={formData.methodology}
        placeholder="Descreva a metodologia que será utilizada para implementar o projeto, incluindo estratégias, ferramentas e abordagens"
        rows={3}
        required
        error={getFieldError('methodology')}
        helperText="Como o projeto será implementado? Quais métodos e estratégias serão utilizados?"
        showCharCount
        minLength={50}
        onChange={(e) => handleInputChange('methodology', e.target.value)}
        onBlur={(e) => handleInputBlur('methodology', e.target.value)}
      />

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

Step2_Objectives.displayName = 'Step2_Objectives';

export default Step2_Objectives;