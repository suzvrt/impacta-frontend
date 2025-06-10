import { memo } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { FieldError } from './FieldError';
import { messages } from '../../../i18n/messages';
import { type MilestoneStepProps } from './types';

export const MilestoneStep = memo(({
  formData,
  errors,
  touched,
  getFieldProps,
  onMilestoneChange,
  onAddMilestone,
  onRemoveMilestone,
  onMilestoneDeliverableChange,
  onAddMilestoneDeliverable,
  onRemoveMilestoneDeliverable
}: MilestoneStepProps) => {
  return (
    <Card className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Planejamento de Marcos
        </h2>
        <p className="text-gray-600">
          Defina os marcos principais do projeto com datas e entregáveis específicos.
        </p>
      </div>

      <div className="space-y-8">
        {/* Milestones Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Marcos do Projeto
            </label>
            <Button
              type="button"
              onClick={onAddMilestone}
              variant="primary"
              size="small"
            >
              + Adicionar Marco
            </Button>
          </div>
          
          {formData.milestones.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-500 mb-4">{messages.forms.milestones.noMilestones}</p>
              <Button
                type="button"
                onClick={onAddMilestone}
                variant="primary"
              >
                Adicionar Primeiro Marco
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {formData.milestones.map((milestone, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-medium text-gray-900">
                      Marco {index + 1}
                    </h4>
                    {formData.milestones.length > 1 && (
                      <Button
                        type="button"
                        onClick={() => onRemoveMilestone(index)}
                        variant="danger"
                        size="small"
                      >
                        Remover
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Milestone Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome do Marco *
                      </label>
                      <Input
                        value={milestone.milestone_name}
                        onChange={(e) => onMilestoneChange(index, 'milestone_name', e.target.value)}
                        placeholder={messages.forms.placeholders.milestoneName}
                        {...getFieldProps(`milestone_${index}_name`)}
                      />
                      <FieldError field={`milestone_${index}_name`} errors={errors} touched={touched} />
                    </div>

                    {/* Planned Date */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Data Planejada *
                      </label>
                      <Input
                        type="date"
                        value={milestone.planned_date}
                        onChange={(e) => onMilestoneChange(index, 'planned_date', e.target.value)}
                        {...getFieldProps(`milestone_${index}_date`)}
                      />
                      <FieldError field={`milestone_${index}_date`} errors={errors} touched={touched} />
                    </div>
                  </div>

                  {/* Milestone Description */}
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Descrição do Marco
                    </label>
                    <Textarea
                      value={milestone.milestone_description}
                      onChange={(e) => onMilestoneChange(index, 'milestone_description', e.target.value)}
                      placeholder={messages.forms.placeholders.milestoneDescription}
                      rows={3}
                    />
                  </div>

                  {/* Deliverables */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Entregáveis *
                      </label>
                      <Button
                        type="button"
                        onClick={() => onAddMilestoneDeliverable(index)}
                        variant="secondary"
                        size="small"
                      >
                        + Entregável
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {milestone.deliverables.map((deliverable, delIndex) => (
                        <div key={delIndex} className="flex items-center space-x-2">
                          <Input
                            value={deliverable}
                            onChange={(e) => onMilestoneDeliverableChange(index, delIndex, e.target.value)}
                            placeholder={messages.forms.placeholders.milestoneDeliverable}
                            className="flex-1"
                          />
                          {milestone.deliverables.length > 1 && (
                            <Button
                              type="button"
                              onClick={() => onRemoveMilestoneDeliverable(index, delIndex)}
                              variant="ghost"
                              size="small"
                              className="text-red-600 hover:text-red-800"
                            >
                              ✕
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                    <FieldError field={`milestone_${index}_deliverables`} errors={errors} touched={touched} />
                  </div>

                  {/* Notes */}
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Observações
                    </label>
                    <Textarea
                      value={milestone.notes}
                      onChange={(e) => onMilestoneChange(index, 'notes', e.target.value)}
                      placeholder={messages.forms.placeholders.milestoneNotes}
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          <FieldError field="milestones" errors={errors} touched={touched} />
        </div>

        {/* Milestone Planning Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">💡 Dicas para Planejamento de Marcos</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Defina marcos mensuráveis e específicos</li>
            <li>• Distribua os marcos ao longo do cronograma do projeto</li>
            <li>• Inclua entregáveis concretos para cada marco</li>
            <li>• Considere dependências entre marcos</li>
            <li>• Mantenha marcos realistas e alcançáveis</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}); 