import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput, ValidatedSelect } from '../ui';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';

// Disbursement method options
const DISBURSEMENT_METHODS = [
  { value: 'by_phases', label: 'Por Fases/Marcos' },
  { value: 'monthly', label: 'Mensal' },
  { value: 'quarterly', label: 'Trimestral' },
  { value: 'lump_sum', label: 'Valor Único' },
  { value: 'other', label: 'Personalizado' }
];

interface Step5BudgetProps {
  onNext: () => void;
  onBack: () => void;
}

const Step5_Budget = memo(({ onNext, onBack }: Step5BudgetProps) => {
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
    step: 5, 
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

  // Handle checkbox changes
  const handleCheckboxChange = useCallback((fieldName: string, checked: boolean) => {
    updateFormField(fieldName as keyof typeof formData, checked);
    markFieldAsTouched(fieldName);
  }, [updateFormField, markFieldAsTouched]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    if (isValid) {
      onNext();
    }
  }, [isValid, onNext]);

  // Mark fields as touched on mount if they have values
  useEffect(() => {
    const fieldsToTouch = [
      'total_amount_requested',
      'has_other_funding_sources',
      'other_funding_description',
      'other_funding_amount',
      'preferred_disbursement_method',
      'disbursement_notes'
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
        Orçamento do Projeto
      </h3>
      
      {/* Total Amount Requested */}
      <ValidatedInput
        label="Valor Total Solicitado (R$)"
        type="number"
        name="total_amount_requested"
        value={formData.total_amount_requested?.toString() || ''}
        placeholder="Ex: 50000"
        required
        min={1}
        max={10000000}
        step="1"
        error={getFieldError('total_amount_requested')}
        helperText="Valor total que você precisa para executar o projeto"
        onChange={(e) => handleInputChange('total_amount_requested', parseFloat(e.target.value) || 0)}
        onBlur={(e) => handleInputBlur('total_amount_requested', parseFloat(e.target.value) || 0)}
      />

      {/* Has Other Funding Sources */}
      <div>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.has_other_funding_sources || false}
            onChange={(e) => handleCheckboxChange('has_other_funding_sources', e.target.checked)}
            className="w-4 h-4 text-impacta-500 rounded focus:ring-impacta-500"
          />
          <span className="text-sm font-medium text-gray-700">
            Possui outras fontes de financiamento?
          </span>
        </label>
        <p className="text-xs text-gray-500 mt-1 ml-6">
          Marque se você já tem ou planeja ter outras fontes de financiamento além desta solicitação
        </p>
      </div>

      {/* Conditional fields for other funding sources */}
      {formData.has_other_funding_sources && (
        <>
          <ValidatedInput
            label="Descrição das Outras Fontes"
            type="textarea"
            name="other_funding_description"
            value={formData.other_funding_description}
            placeholder="Descreva as outras fontes de financiamento (ex: patrocinadores, doações, recursos próprios, etc.)"
            rows={3}
            required
            maxLength={500}
            error={getFieldError('other_funding_description')}
            helperText="Descreva quais são as outras fontes de financiamento"
            showCharCount
            onChange={(e) => handleInputChange('other_funding_description', e.target.value)}
            onBlur={(e) => handleInputBlur('other_funding_description', e.target.value)}
          />

          <ValidatedInput
            label="Valor das Outras Fontes (R$)"
            type="number"
            name="other_funding_amount"
            value={formData.other_funding_amount?.toString() || ''}
            placeholder="Ex: 20000"
            min={0}
            max={10000000}
            step="1"
            error={getFieldError('other_funding_amount')}
            helperText="Valor total das outras fontes de financiamento"
            onChange={(e) => handleInputChange('other_funding_amount', parseFloat(e.target.value) || undefined)}
            onBlur={(e) => handleInputBlur('other_funding_amount', parseFloat(e.target.value) || undefined)}
          />
        </>
      )}

      {/* Preferred Disbursement Method */}
      <ValidatedSelect
        label="Método de Desembolso Preferido"
        name="preferred_disbursement_method"
        value={formData.preferred_disbursement_method || ''}
        options={DISBURSEMENT_METHODS}
        placeholder="Selecione como prefere receber os recursos"
        required
        error={getFieldError('preferred_disbursement_method')}
        helperText="Como você gostaria de receber os recursos financeiros?"
        onChange={(e) => handleInputChange('preferred_disbursement_method', e.target.value)}
        onBlur={(e) => handleInputBlur('preferred_disbursement_method', e.target.value)}
      />

      {/* Disbursement Notes */}
      <ValidatedInput
        label="Observações sobre Desembolso (Opcional)"
        type="textarea"
        name="disbursement_notes"
        value={formData.disbursement_notes}
        placeholder="Adicione observações específicas sobre o desembolso (ex: preferências de datas, condições especiais, etc.)"
        rows={2}
        maxLength={300}
        error={getFieldError('disbursement_notes')}
        helperText="Observações adicionais sobre o processo de desembolso"
        showCharCount
        onChange={(e) => handleInputChange('disbursement_notes', e.target.value)}
        onBlur={(e) => handleInputBlur('disbursement_notes', e.target.value)}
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

Step5_Budget.displayName = 'Step5_Budget';

export default Step5_Budget;