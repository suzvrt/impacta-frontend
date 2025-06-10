import { memo } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Button } from '../../ui/Button';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { messages } from '../../../i18n/messages';
import { type TargetAudienceStepProps } from './types';

export const TargetAudienceStep = memo(({
  formData,
  errors,
  touched,
  onInputChange,
  getFieldProps,
  onIndicatorChange,
  onAddIndicator,
  onRemoveIndicator,
  onDateChange
}: TargetAudienceStepProps) => {
  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Público-Alvo e Cronograma
      </h3>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Perfil do Público-Alvo *
        </label>
        <Textarea
          value={formData.target_audience_profile}
          onChange={(e) => onInputChange('target_audience_profile', e.target.value)}
          placeholder={messages.forms.placeholders.targetAudience}
          rows={4}
          {...getFieldProps('target_audience_profile')}
        />
        <FieldError field="target_audience_profile" errors={errors} touched={touched} />
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Número Estimado de Beneficiários *
        </label>
        <Input
          type="number"
          value={formData.estimated_beneficiaries?.toString() || ''}
          onChange={(e) => onInputChange('estimated_beneficiaries', parseInt(e.target.value) || '')}
                      placeholder={messages.forms.placeholders.beneficiariesNumber}
          {...getFieldProps('estimated_beneficiaries')}
        />
        <FieldError field="estimated_beneficiaries" errors={errors} touched={touched} />
        <p className="text-sm text-secondary-600 mt-1">
          Número total de pessoas que serão diretamente beneficiadas pelo projeto
        </p>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <h4 className="text-lg font-semibold text-primary-900 mb-4">{messages.forms.sections.projectTimeline}</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-primary-900 mb-2">
              Data de Início *
            </label>
            <Input
              type="date"
              value={formData.start_date}
              onChange={(e) => onDateChange('start_date', e.target.value)}
              {...getFieldProps('start_date')}
            />
            <FieldError field="start_date" errors={errors} touched={touched} />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary-900 mb-2">
              Data de Término *
            </label>
            <Input
              type="date"
              value={formData.end_date}
              onChange={(e) => onDateChange('end_date', e.target.value)}
              {...getFieldProps('end_date')}
            />
            <FieldError field="end_date" errors={errors} touched={touched} />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Duração (em meses)
          </label>
          <Input
            type="number"
            value={formData.duration_months?.toString() || ''}
            onChange={(e) => onInputChange('duration_months', parseInt(e.target.value) || '')}
            placeholder={messages.forms.placeholders.duration}
            readOnly
          />
          <p className="text-sm text-secondary-600 mt-1">
            {formData.start_date && formData.end_date 
              ? 'Calculado automaticamente com base nas datas selecionadas'
              : 'Será calculado automaticamente quando as datas forem preenchidas'
            }
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Descrição do Cronograma
          </label>
          <Textarea
            value={formData.timeline_description}
            onChange={(e) => onInputChange('timeline_description', e.target.value)}
            placeholder={messages.forms.placeholders.timelineDescription}
            rows={3}
          />
        </div>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <h4 className="text-lg font-semibold text-primary-900 mb-4">{messages.forms.sections.successIndicators}</h4>
        
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Como você medirá o sucesso do projeto? *
          </label>
          {formData.success_indicators.map((indicator, index) => (
            <div key={index} className="flex gap-2 mb-3">
              <Input
                value={indicator}
                onChange={(e) => onIndicatorChange(index, e.target.value)}
                placeholder={`Indicador ${index + 1} (ex: "80% dos participantes concluirão o curso")`}
                className="flex-1"
              />
              {formData.success_indicators.length > 1 && (
                <Button
                  variant="secondary"
                  onClick={() => onRemoveIndicator(index)}
                  className="px-3"
                >
                  ×
                </Button>
              )}
            </div>
          ))}
          <FieldError field="success_indicators" errors={errors} touched={touched} />
          <Button
            variant="outline"
            onClick={onAddIndicator}
            size="small"
            className="mt-2"
          >
            + Adicionar Indicador
          </Button>
          <p className="text-sm text-secondary-600 mt-2">
            Defina metas mensuráveis e específicas para avaliar o impacto do projeto
          </p>
        </div>
      </div>
    </div>
  );
}); 