import { memo, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { objectivesSchema, type ObjectivesData } from '../../lib/validators/project-schema';

interface Step2ObjectivesProps {
  onNext: () => void;
  onBack: () => void;
}

const Step2_Objectives = memo(({ onNext, onBack }: Step2ObjectivesProps) => {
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
  } = useForm<ObjectivesData>({
    resolver: zodResolver(objectivesSchema),
    mode: 'onBlur',
    defaultValues: {
      general_objective: formData.general_objective || '',
      specific_objectives: formData.specific_objectives.length > 0 ? formData.specific_objectives : [''],
      full_description: formData.full_description || '',
      methodology: formData.methodology || ''
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: control as any,
    name: 'specific_objectives'
  });

  // Convert React Hook Form errors to store format
  useEffect(() => {
    const errorMessages: Record<string, string> = {};
    Object.keys(formErrors).forEach(key => {
      const error = formErrors[key as keyof ObjectivesData];
      if (error) {
        errorMessages[key] = error.message || 'Campo inválido';
      }
    });
    setErrors(errorMessages);
  }, [formErrors, setErrors]);

  useEffect(() => {
    const hasProjectData = formData.general_objective && formData.general_objective.trim() !== '';
    if (hasProjectData) {
      reset({
        general_objective: formData.general_objective,
        specific_objectives: formData.specific_objectives.length > 0 ? formData.specific_objectives : [''],
        full_description: formData.full_description,
        methodology: formData.methodology
      });
    }
  }, [
    formData.general_objective,
    formData.specific_objectives,
    formData.full_description,
    formData.methodology,
    reset
  ]);

  const onSubmit = (data: ObjectivesData) => {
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
        Objetivos do Projeto
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Objetivo Geral *
        </label>
        <Textarea
          {...register('general_objective')}
          placeholder="Descreva o objetivo geral do seu projeto"
          rows={3}
          error={!!formErrors.general_objective}
        />
        {formErrors.general_objective && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.general_objective.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Objetivos Específicos *
        </label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center space-x-2 mb-2">
            <Input
              {...register(`specific_objectives.${index}` as const)}
              placeholder={`Objetivo específico ${index + 1}`}
              error={!!formErrors.specific_objectives?.[index]}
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
          Adicionar Objetivo
        </Button>
        {formErrors.specific_objectives && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.specific_objectives.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Descrição Completa *
        </label>
        <Textarea
          {...register('full_description')}
          placeholder="Descreva detalhadamente seu projeto"
          rows={4}
          error={!!formErrors.full_description}
        />
        {formErrors.full_description && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.full_description.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Metodologia *
        </label>
        <Textarea
          {...register('methodology')}
          placeholder="Descreva a metodologia que será utilizada"
          rows={3}
          error={!!formErrors.methodology}
        />
        {formErrors.methodology && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.methodology.message}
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

Step2_Objectives.displayName = 'Step2_Objectives';

export default Step2_Objectives; 