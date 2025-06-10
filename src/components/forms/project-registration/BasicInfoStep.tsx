import { memo } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Select } from '../../ui/Select';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { messages } from '../../../i18n/messages';
import { 
  type StepComponentProps,
  IMPACT_AREAS,
  BRAZILIAN_STATES
} from './types';

export const BasicInfoStep = memo(({
  formData,
  errors,
  touched,
  onInputChange,
  getFieldProps
}: StepComponentProps) => {
  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Informações Básicas do Projeto
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Nome do Projeto *
        </label>
        <Input
          value={formData.project_name}
          onChange={(e) => onInputChange('project_name', e.target.value)}
          placeholder={messages.forms.placeholders.projectName}
          {...getFieldProps('project_name')}
        />
        <FieldError field="project_name" errors={errors} touched={touched} />
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Resumo Executivo * (máx. 500 caracteres)
        </label>
        <Textarea
          value={formData.executive_summary}
          onChange={(e) => onInputChange('executive_summary', e.target.value)}
          placeholder={messages.forms.placeholders.executiveSummary}
          rows={3}
          maxLength={500}
          {...getFieldProps('executive_summary')}
        />
        <div className="flex justify-between items-center mt-1">
          <FieldError field="executive_summary" errors={errors} touched={touched} />
          <p className="text-sm text-secondary-500">
            {formData.executive_summary.length}/500 caracteres
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Área de Impacto Principal *
        </label>
        <Select
          value={formData.primary_impact_area}
          onChange={(e) => onInputChange('primary_impact_area', e.target.value)}
          options={IMPACT_AREAS}
          placeholder={messages.forms.placeholders.impactArea}
          {...getFieldProps('primary_impact_area')}
        />
        <FieldError field="primary_impact_area" errors={errors} touched={touched} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Cidade *
          </label>
          <Input
            value={formData.project_city}
            onChange={(e) => onInputChange('project_city', e.target.value)}
            placeholder={messages.forms.placeholders.city}
            {...getFieldProps('project_city')}
          />
          <FieldError field="project_city" errors={errors} touched={touched} />
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Estado *
          </label>
          <Select
            value={formData.project_state}
            onChange={(e) => onInputChange('project_state', e.target.value)}
            options={BRAZILIAN_STATES.map(state => ({ value: state, label: state }))}
            placeholder={messages.forms.placeholders.state}
            {...getFieldProps('project_state')}
          />
          <FieldError field="project_state" errors={errors} touched={touched} />
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            País *
          </label>
          <Input
            value={formData.project_country}
            onChange={(e) => onInputChange('project_country', e.target.value)}
            readOnly
          />
        </div>
      </div>
    </div>
  );
}); 