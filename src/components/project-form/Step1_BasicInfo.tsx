import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput, ValidatedSelect } from '../ui';
import { designSystem } from '../../styles/components';
import { messages } from '../../i18n/messages';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';

// Constants for impact areas and Brazilian states
const IMPACT_AREAS = [
  { value: 'social', label: 'Social' },
  { value: 'environmental', label: 'Ambiental' },
  { value: 'economic', label: 'Econômico' },
  { value: 'education', label: 'Educação' },
  { value: 'health', label: 'Saúde' },
  { value: 'culture', label: 'Cultura' },
  { value: 'technology', label: 'Tecnologia' },
  { value: 'infrastructure', label: 'Infraestrutura' }
];

const BRAZILIAN_STATES = [
  { value: 'Acre', label: 'Acre' },
  { value: 'Alagoas', label: 'Alagoas' },
  { value: 'Amapá', label: 'Amapá' },
  { value: 'Amazonas', label: 'Amazonas' },
  { value: 'Bahia', label: 'Bahia' },
  { value: 'Ceará', label: 'Ceará' },
  { value: 'Distrito Federal', label: 'Distrito Federal' },
  { value: 'Espírito Santo', label: 'Espírito Santo' },
  { value: 'Goiás', label: 'Goiás' },
  { value: 'Maranhão', label: 'Maranhão' },
  { value: 'Mato Grosso', label: 'Mato Grosso' },
  { value: 'Mato Grosso do Sul', label: 'Mato Grosso do Sul' },
  { value: 'Minas Gerais', label: 'Minas Gerais' },
  { value: 'Pará', label: 'Pará' },
  { value: 'Paraíba', label: 'Paraíba' },
  { value: 'Paraná', label: 'Paraná' },
  { value: 'Pernambuco', label: 'Pernambuco' },
  { value: 'Piauí', label: 'Piauí' },
  { value: 'Rio de Janeiro', label: 'Rio de Janeiro' },
  { value: 'Rio Grande do Norte', label: 'Rio Grande do Norte' },
  { value: 'Rio Grande do Sul', label: 'Rio Grande do Sul' },
  { value: 'Rondônia', label: 'Rondônia' },
  { value: 'Roraima', label: 'Roraima' },
  { value: 'Santa Catarina', label: 'Santa Catarina' },
  { value: 'São Paulo', label: 'São Paulo' },
  { value: 'Sergipe', label: 'Sergipe' },
  { value: 'Tocantins', label: 'Tocantins' }
];

interface Step1BasicInfoProps {
  onNext: () => void;
}

const Step1_BasicInfo = memo(({ onNext }: Step1BasicInfoProps) => {
  // Zustand store
  const { 
    formData, 
    updateFormField
  } = useProjectFormStore();

  // Form validation hook
  const {
    isValid,
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched
  } = useFormValidation({ 
    step: 1, 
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

  // Handle form submission
  const handleSubmit = useCallback(() => {
    if (isValid) {
      onNext();
    }
  }, [isValid, onNext]);

  // Mark all fields as touched on mount if they have values
  useEffect(() => {
    const fieldsToTouch = [
      'project_name',
      'executive_summary',
      'primary_impact_area',
      'project_city',
      'project_state',
      'project_country'
    ];

    fieldsToTouch.forEach(field => {
      if (formData[field as keyof typeof formData]) {
        markFieldAsTouched(field);
      }
    });
  }, [formData, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Informações Básicas do Projeto
      </h3>
      
      {/* Project Name */}
      <ValidatedInput
        label="Nome do Projeto"
        name="project_name"
        value={formData.project_name}
        placeholder={messages.forms.placeholders.projectName}
        required
        error={getFieldError('project_name')}
        helperText="Escolha um nome claro e descritivo para seu projeto"
        showCharCount
        maxLength={255}
        onChange={(e) => handleInputChange('project_name', e.target.value)}
        onBlur={(e) => handleInputBlur('project_name', e.target.value)}
      />

      {/* Executive Summary */}
      <ValidatedInput
        label="Resumo Executivo"
        type="textarea"
        name="executive_summary"
        value={formData.executive_summary}
        placeholder={messages.forms.placeholders.executiveSummary}
        rows={3}
        required
        maxLength={500}
        error={getFieldError('executive_summary')}
        helperText="Descreva de forma concisa o que é o projeto, qual problema resolve e como"
        showCharCount
        onChange={(e) => handleInputChange('executive_summary', e.target.value)}
        onBlur={(e) => handleInputBlur('executive_summary', e.target.value)}
      />

      {/* Primary Impact Area */}
      <ValidatedSelect
        label="Área de Impacto Principal"
        name="primary_impact_area"
        value={formData.primary_impact_area}
        options={IMPACT_AREAS}
        placeholder={messages.forms.placeholders.impactArea}
        required
        error={getFieldError('primary_impact_area')}
        helperText="Selecione a área principal onde seu projeto terá impacto"
        onChange={(e) => handleInputChange('primary_impact_area', e.target.value)}
        onBlur={(e) => handleInputBlur('primary_impact_area', e.target.value)}
      />

      {/* Location */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ValidatedInput
          label="Cidade"
          name="project_city"
          value={formData.project_city}
          placeholder={messages.forms.placeholders.city}
          required
          maxLength={100}
          error={getFieldError('project_city')}
          helperText="Cidade onde o projeto será executado"
          onChange={(e) => handleInputChange('project_city', e.target.value)}
          onBlur={(e) => handleInputBlur('project_city', e.target.value)}
        />
        
        <ValidatedSelect
          label="Estado"
          name="project_state"
          value={formData.project_state}
          options={BRAZILIAN_STATES}
          placeholder={messages.forms.placeholders.state}
          required
          error={getFieldError('project_state')}
          helperText="Estado onde o projeto será executado"
          onChange={(e) => handleInputChange('project_state', e.target.value)}
          onBlur={(e) => handleInputBlur('project_state', e.target.value)}
        />
        
        <ValidatedInput
          label="País"
          name="project_country"
          value={formData.project_country || 'Brasil'}
          readOnly
          className="bg-gray-50"
          helperText="País onde o projeto será executado"
        />
      </div>

      {/* Navigation Button */}
      <div className="flex justify-end pt-6">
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

Step1_BasicInfo.displayName = 'Step1_BasicInfo';

export default Step1_BasicInfo;