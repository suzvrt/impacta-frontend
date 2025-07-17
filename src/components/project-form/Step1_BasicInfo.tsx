import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { designSystem } from '../../styles/components';
import { messages } from '../../i18n/messages';
import { useProjectFormStore } from '../../stores/project-form-store';
import { basicInfoSchema, type BasicInfoData } from '../../lib/validators/project-schema';
import { Controller } from 'react-hook-form';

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
  'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal',
  'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul',
  'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí',
  'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia',
  'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins'
];

interface Step1BasicInfoProps {
  onNext: () => void;
}

const Step1_BasicInfo = memo(({ onNext }: Step1BasicInfoProps) => {
  // Zustand store
  const { 
    formData, 
    setFormData, 
    setErrors
  } = useProjectFormStore();

  // React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors: formErrors, isValid },
    watch,
    reset,
    control
  } = useForm<BasicInfoData>({
    resolver: zodResolver(basicInfoSchema),
    mode: 'onBlur',
    defaultValues: {
      project_name: formData.project_name || '',
      executive_summary: formData.executive_summary || '',
      primary_impact_area: formData.primary_impact_area || '',
      project_city: formData.project_city || '',
      project_state: formData.project_state || '',
      project_country: formData.project_country || 'Brasil'
    }
  });

  // Watch form values to sync with store
  const watchedValues = watch();

  // Reset form when project data is loaded (for edit mode)
  useEffect(() => {
    // Only reset if we have actual project data (not empty strings)
    const hasProjectData = formData.project_name && formData.project_name.trim() !== '';
    
    if (hasProjectData) {
      reset({
        project_name: formData.project_name,
        executive_summary: formData.executive_summary,
        primary_impact_area: formData.primary_impact_area,
        project_city: formData.project_city,
        project_state: formData.project_state,
        project_country: formData.project_country
      });
    }
  }, [formData.project_name, formData.executive_summary, formData.primary_impact_area, formData.project_city, formData.project_state, formData.project_country, reset]);

  // Convert React Hook Form errors to store format
  useEffect(() => {
    const errorMessages: Record<string, string> = {};
    Object.keys(formErrors).forEach(key => {
      const error = formErrors[key as keyof BasicInfoData];
      if (error) {
        errorMessages[key] = error.message || 'Campo inválido';
      }
    });
    setErrors(errorMessages);
  }, [formErrors, setErrors]);

  const onSubmit = (data: BasicInfoData) => {
    // Save to store
    setFormData(data);
    
    // Clear errors
    setErrors({});
    
    // Proceed to next step
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Informações Básicas do Projeto
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Nome do Projeto *
        </label>
        <Input
          {...register('project_name')}
          placeholder={messages.forms.placeholders.projectName}
          error={!!formErrors.project_name}
        />
        {formErrors.project_name && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.project_name.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Resumo Executivo * (máx. 500 caracteres)
        </label>
        <Textarea
          {...register('executive_summary')}
          placeholder={messages.forms.placeholders.executiveSummary}
          rows={3}
          maxLength={500}
          error={!!formErrors.executive_summary}
        />
        <div className="flex justify-between items-center mt-1">
          {formErrors.executive_summary && (
            <p className="text-sm text-red-600">
              {formErrors.executive_summary.message}
            </p>
          )}
          <p className="text-sm text-secondary-500 ml-auto">
            {watchedValues.executive_summary?.length || 0}/500 caracteres
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Área de Impacto Principal *
        </label>
        <Controller
          control={control}
          name="primary_impact_area"
          render={({ field }) => (
            <Select
              options={IMPACT_AREAS}
              value={field.value || ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
              placeholder={messages.forms.placeholders.impactArea}
              error={!!formErrors.primary_impact_area}
            />
          )}
        />
        {formErrors.primary_impact_area && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.primary_impact_area.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Cidade *
          </label>
          <Input
            {...register('project_city')}
            placeholder={messages.forms.placeholders.city}
            error={!!formErrors.project_city}
          />
          {formErrors.project_city && (
            <p className="mt-1 text-sm text-red-600">
              {formErrors.project_city.message}
            </p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Estado *
          </label>
          <Controller
            control={control}
            name="project_state"
            render={({ field }) => (
              <Select
                options={BRAZILIAN_STATES.map(state => ({ value: state, label: state }))}
                value={field.value || ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                placeholder={messages.forms.placeholders.state}
                error={!!formErrors.project_state}
              />
            )}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            País *
          </label>
          <Input
            {...register('project_country')}
            readOnly
            className="bg-gray-50"
          />
        </div>
      </div>

      <div className="flex justify-end pt-6">
        <button
          type="submit"
          disabled={!isValid}
          className={`${designSystem.button.primary} ${
            !isValid ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Próximo
        </button>
      </div>
    </form>
  );
});

Step1_BasicInfo.displayName = 'Step1_BasicInfo';

export default Step1_BasicInfo; 