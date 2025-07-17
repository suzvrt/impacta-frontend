import { memo, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { targetAudienceSchema, type TargetAudienceData } from '../../lib/validators/project-schema';

interface Step4TargetAudienceProps {
  onNext: () => void;
  onBack: () => void;
}

const Step4_TargetAudience = memo(({ onNext, onBack }: Step4TargetAudienceProps) => {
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
    control,
    reset
  } = useForm<TargetAudienceData>({
    resolver: zodResolver(targetAudienceSchema),
    mode: 'onBlur',
    defaultValues: {
      target_audience_profile: formData.target_audience_profile || '',
      estimated_beneficiaries: formData.estimated_beneficiaries || 0,
      start_date: formData.start_date || '',
      end_date: formData.end_date || '',
      duration_months: formData.duration_months,
      timeline_description: formData.timeline_description || '',
      success_indicators: formData.success_indicators.length > 0 ? formData.success_indicators : ['']
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: control as any,
    name: 'success_indicators'
  });

  useEffect(() => {
    const hasProjectData = formData.target_audience_profile && formData.target_audience_profile.trim() !== '';
    if (hasProjectData) {
      reset({
        target_audience_profile: formData.target_audience_profile,
        estimated_beneficiaries: formData.estimated_beneficiaries,
        start_date: formData.start_date,
        end_date: formData.end_date,
        duration_months: formData.duration_months,
        timeline_description: formData.timeline_description,
        success_indicators: formData.success_indicators.length > 0 ? formData.success_indicators : ['']
      });
    }
  }, [
    formData.target_audience_profile,
    formData.estimated_beneficiaries,
    formData.start_date,
    formData.end_date,
    formData.duration_months,
    formData.timeline_description,
    formData.success_indicators,
    reset
  ]);

  const onSubmit = (data: TargetAudienceData) => {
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
        Público-Alvo e Cronograma
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Perfil do Público-Alvo *
        </label>
        <Textarea
          {...register('target_audience_profile')}
          placeholder="Descreva o perfil do público-alvo beneficiado pelo projeto"
          rows={3}
          error={!!formErrors.target_audience_profile}
        />
        {formErrors.target_audience_profile && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.target_audience_profile.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Número Estimado de Beneficiários *
        </label>
        <Input
          type="number"
          {...register('estimated_beneficiaries')}
          placeholder="Ex: 500"
          error={!!formErrors.estimated_beneficiaries}
        />
        {formErrors.estimated_beneficiaries && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.estimated_beneficiaries.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Data de Início *
          </label>
          <Input
            type="date"
            {...register('start_date')}
            error={!!formErrors.start_date}
          />
          {formErrors.start_date && (
            <p className="mt-1 text-sm text-red-600">
              {formErrors.start_date.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Data de Término *
          </label>
          <Input
            type="date"
            {...register('end_date')}
            error={!!formErrors.end_date}
          />
          {formErrors.end_date && (
            <p className="mt-1 text-sm text-red-600">
              {formErrors.end_date.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Indicadores de Sucesso *
        </label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center space-x-2 mb-2">
            <Input
              {...register(`success_indicators.${index}` as const)}
              placeholder={`Indicador ${index + 1}`}
              error={!!formErrors.success_indicators?.[index]}
            />
            {fields.length > 1 && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => remove(index)}
              >
                Remover
              </Button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="small"
          onClick={() => (append as any)('')}
        >
          Adicionar Indicador
        </Button>
        {formErrors.success_indicators && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.success_indicators.message}
          </p>
        )}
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

Step4_TargetAudience.displayName = 'Step4_TargetAudience';

export default Step4_TargetAudience; 