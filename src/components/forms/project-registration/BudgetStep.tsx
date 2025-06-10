import { memo } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Select } from '../../ui/Select';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { messages } from '../../../i18n/messages';
import { type StepComponentProps, DISBURSEMENT_METHODS } from './types';

export const BudgetStep = memo(({
  formData,
  errors,
  touched,
  onInputChange,
  getFieldProps
}: StepComponentProps) => {
  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Orçamento e Financiamento
      </h3>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Valor Total Solicitado (R$) *
        </label>
        <Input
          type="number"
          value={formData.total_amount_requested?.toString() || ''}
          onChange={(e) => onInputChange('total_amount_requested', parseFloat(e.target.value) || '')}
          placeholder={messages.forms.placeholders.totalAmount}
          {...getFieldProps('total_amount_requested')}
        />
        <FieldError field="total_amount_requested" errors={errors} touched={touched} />
        <p className="text-sm text-secondary-600 mt-1">
          Valor em reais do investimento solicitado para todo o projeto
        </p>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <h4 className="text-lg font-semibold text-primary-900 mb-4">{messages.forms.sections.otherFundingSources}</h4>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="hasOtherFunding"
              checked={formData.has_other_funding_sources}
              onChange={(e) => onInputChange('has_other_funding_sources', e.target.checked)}
              className="mt-1 h-4 w-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="hasOtherFunding" className="text-sm font-medium text-primary-900">
              O projeto possui outras fontes de financiamento (recursos próprios, parcerias, governo, etc.)
            </label>
          </div>

          {formData.has_other_funding_sources && (
            <div className="ml-7 space-y-4 bg-primary-50 p-4 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-primary-900 mb-2">
                  Descrição das Outras Fontes *
                </label>
                <Textarea
                  value={formData.other_funding_description}
                  onChange={(e) => onInputChange('other_funding_description', e.target.value)}
                  placeholder={messages.forms.placeholders.otherFunding}
                  rows={3}
                />
                <FieldError field="other_funding_description" errors={errors} touched={touched} />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-900 mb-2">
                  Valor das Outras Fontes (R$)
                </label>
                <Input
                  type="number"
                  value={formData.other_funding_amount?.toString() || ''}
                  onChange={(e) => onInputChange('other_funding_amount', parseFloat(e.target.value) || '')}
                  placeholder={messages.forms.placeholders.otherFundingAmount}
                />
                <p className="text-sm text-secondary-600 mt-1">
                  Valor total das outras fontes de financiamento (opcional)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <h4 className="text-lg font-semibold text-primary-900 mb-4">{messages.forms.sections.disbursementMethod}</h4>
        
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Como você prefere receber o investimento? *
          </label>
          <Select
            value={formData.preferred_disbursement_method}
            onChange={(e) => onInputChange('preferred_disbursement_method', e.target.value)}
            options={DISBURSEMENT_METHODS}
            placeholder={messages.forms.placeholders.disbursementMethod}
            {...getFieldProps('preferred_disbursement_method')}
          />
          <FieldError field="preferred_disbursement_method" errors={errors} touched={touched} />
          <p className="text-sm text-secondary-600 mt-1">
            Escolha a forma que melhor se adequa à execução do seu projeto
          </p>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Observações sobre o Repasse
          </label>
          <Textarea
            value={formData.disbursement_notes}
            onChange={(e) => onInputChange('disbursement_notes', e.target.value)}
            placeholder={messages.forms.placeholders.disbursementNotes}
            rows={3}
          />
        </div>
      </div>

      {/* Budget Summary */}
      <div className="border-t border-primary-100 pt-6">
        <div className="bg-gradient-to-br from-primary-50 to-secondary-50 p-6 rounded-lg">
          <h4 className="text-lg font-semibold text-primary-900 mb-4">📊 Resumo Financeiro</h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-primary-700 font-medium">Valor Solicitado:</span>
              <span className="text-primary-900 font-bold text-lg">
                {formData.total_amount_requested 
                  ? `R$ ${Number(formData.total_amount_requested).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                  : 'R$ 0,00'
                }
              </span>
            </div>
            
            {formData.has_other_funding_sources && formData.other_funding_amount && (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">Outras Fontes:</span>
                  <span className="text-secondary-700 font-medium">
                    R$ {Number(formData.other_funding_amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="border-t border-primary-200 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-primary-800 font-semibold">Orçamento Total:</span>
                    <span className="text-primary-900 font-bold text-xl">
                      R$ {(Number(formData.total_amount_requested || 0) + Number(formData.other_funding_amount || 0)).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </>
            )}
            
            <div className="mt-4 text-sm text-secondary-600">
              <span className="font-medium">Forma de Repasse:</span> {
                DISBURSEMENT_METHODS.find(method => method.value === formData.preferred_disbursement_method)?.label || 'Não selecionada'
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}); 