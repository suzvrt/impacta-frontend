import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { budgetSchema, type BudgetData } from '../../lib/validators/project-schema';

interface Step5BudgetProps {
  onNext: () => void;
  onBack: () => void;
}

const Step5_Budget = memo(({ onNext, onBack }: Step5BudgetProps) => {
  const { formData, setFormData, setErrors } = useProjectFormStore();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors, isValid },
    watch,
    reset
  } = useForm<BudgetData>({
    resolver: zodResolver(budgetSchema),
    mode: 'onChange', // Changed from 'onBlur' to 'onChange' for real-time validation
    defaultValues: {
      total_amount_requested: formData.total_amount_requested && formData.total_amount_requested > 0 ? formData.total_amount_requested : undefined,
      has_other_funding_sources: formData.has_other_funding_sources || false,
      other_funding_description: formData.other_funding_description || '',
      other_funding_amount: formData.other_funding_amount,
      preferred_disbursement_method: formData.preferred_disbursement_method || undefined,
      disbursement_notes: formData.disbursement_notes || ''
    }
  });

  useEffect(() => {
    // Reset form with project data whenever it changes
    reset({
      total_amount_requested: formData.total_amount_requested && formData.total_amount_requested > 0 ? formData.total_amount_requested : undefined,
      has_other_funding_sources: formData.has_other_funding_sources || false,
      other_funding_description: formData.other_funding_description || '',
      other_funding_amount: formData.other_funding_amount,
      preferred_disbursement_method: formData.preferred_disbursement_method || undefined,
      disbursement_notes: formData.disbursement_notes || ''
    });
  }, [
    formData.total_amount_requested,
    formData.has_other_funding_sources,
    formData.other_funding_description,
    formData.other_funding_amount,
    formData.preferred_disbursement_method,
    formData.disbursement_notes,
    reset
  ]);

  const watchedValues = watch();

  const onSubmit = (data: BudgetData) => {
    setFormData(data);
    setErrors({});
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Orçamento do Projeto
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Valor Total Solicitado (R$) *
        </label>
        <Input
          type="number"
          {...register('total_amount_requested')}
          placeholder="Ex: 50000"
          error={!!formErrors.total_amount_requested}
        />
        {formErrors.total_amount_requested && (
          <p className="mt-1 text-sm text-red-600">
            {formErrors.total_amount_requested.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            {...register('has_other_funding_sources')}
          />
          <span className="text-sm font-medium text-primary-900">
            Possui outras fontes de financiamento?
          </span>
        </label>
      </div>

      {watchedValues.has_other_funding_sources && (
        <>
          <div>
            <label className="block text-sm font-medium text-primary-900 mb-2">
              Descrição das Outras Fontes *
            </label>
            <Textarea
              {...register('other_funding_description')}
              placeholder="Descreva as outras fontes de financiamento"
              rows={3}
              error={!!formErrors.other_funding_description}
            />
            {formErrors.other_funding_description && (
              <p className="mt-1 text-sm text-red-600">
                {formErrors.other_funding_description.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-900 mb-2">
              Valor das Outras Fontes (R$)
            </label>
            <Input
              type="number"
              {...register('other_funding_amount')}
              placeholder="Ex: 20000"
              error={!!formErrors.other_funding_amount}
            />
            {formErrors.other_funding_amount && (
              <p className="mt-1 text-sm text-red-600">
                {formErrors.other_funding_amount.message}
              </p>
            )}
          </div>
        </>
      )}

      <div className="flex justify-between pt-6">
        <Button type="button" variant="outline" onClick={onBack}>
          Anterior
        </Button>
        
        <Button type="submit" disabled={!isValid} className={!isValid ? 'opacity-50 cursor-not-allowed' : ''}>
          Próximo
        </Button>
      </div>
    </form>
  );
});

Step5_Budget.displayName = 'Step5_Budget';

export default Step5_Budget; 