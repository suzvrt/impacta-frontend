import { memo } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Button } from '../../ui/Button';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { messages } from '../../../i18n/messages';
import { type ObjectivesStepProps } from './types';

export const ObjectivesStep = memo(({
  formData,
  errors,
  touched,
  onInputChange,
  getFieldProps,
  onObjectiveChange,
  onAddObjective,
  onRemoveObjective
}: ObjectivesStepProps) => {
  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Objetivos e Metodologia
      </h3>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Objetivo Geral *
        </label>
        <Textarea
          value={formData.general_objective}
          onChange={(e) => onInputChange('general_objective', e.target.value)}
          placeholder={messages.forms.placeholders.projectObjective}
          rows={3}
          {...getFieldProps('general_objective')}
        />
        <FieldError field="general_objective" errors={errors} touched={touched} />
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Objetivos Específicos *
        </label>
        {formData.specific_objectives.map((objective, index) => (
          <div key={index} className="flex gap-2 mb-3">
            <Input
              value={objective}
              onChange={(e) => onObjectiveChange(index, e.target.value)}
              placeholder={`Objetivo específico ${index + 1}`}
              className="flex-1"
            />
            {formData.specific_objectives.length > 1 && (
              <Button
                variant="secondary"
                onClick={() => onRemoveObjective(index)}
                className="px-3"
              >
                ×
              </Button>
            )}
          </div>
        ))}
        <FieldError field="specific_objectives" errors={errors} touched={touched} />
        <Button
          variant="outline"
          onClick={onAddObjective}
          size="small"
          className="mt-2"
        >
          + Adicionar Objetivo
        </Button>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Descrição Completa *
        </label>
        <Textarea
          value={formData.full_description}
          onChange={(e) => onInputChange('full_description', e.target.value)}
          placeholder={messages.forms.placeholders.projectDescription}
          rows={5}
          {...getFieldProps('full_description')}
        />
        <FieldError field="full_description" errors={errors} touched={touched} />
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Metodologia *
        </label>
        <Textarea
          value={formData.methodology}
          onChange={(e) => onInputChange('methodology', e.target.value)}
          placeholder={messages.forms.placeholders.methodology}
          rows={4}
          {...getFieldProps('methodology')}
        />
        <FieldError field="methodology" errors={errors} touched={touched} />
      </div>
    </div>
  );
}); 