import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput } from '../ui';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';
import { Trash2, Plus, Calendar } from 'lucide-react';

interface Step6MilestonesProps {
  onNext: () => void;
  onBack: () => void;
}

const Step6_Milestones = memo(({ onNext, onBack }: Step6MilestonesProps) => {
  // Zustand store
  const { 
    formData, 
    addMilestone,
    updateMilestone,
    removeMilestone
  } = useProjectFormStore();

  // Form validation hook
  const {
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched,
    clearFieldError
  } = useFormValidation({ 
    step: 6, 
    validateOnChange: false, 
    validateOnBlur: true 
  });

  // Handle milestone field changes
  const handleMilestoneFieldChange = useCallback((milestoneIndex: number, field: string, value: any) => {
    updateMilestone(milestoneIndex, field as any, value);
    markFieldAsTouched(`milestones.${milestoneIndex}.${field}`);
  }, [updateMilestone, markFieldAsTouched]);

  const handleMilestoneFieldBlur = useCallback((milestoneIndex: number, field: string, value: any) => {
    handleFieldBlur(`milestones.${milestoneIndex}.${field}`, value);
  }, [handleFieldBlur]);

  // Handle deliverable changes
  const handleDeliverableChange = useCallback((milestoneIndex: number, deliverableIndex: number, value: string) => {
    const currentMilestone = formData.milestones[milestoneIndex];
    const updatedDeliverables = [...currentMilestone.deliverables];
    updatedDeliverables[deliverableIndex] = value;
    updateMilestone(milestoneIndex, 'deliverables', updatedDeliverables);
    markFieldAsTouched(`milestones.${milestoneIndex}.deliverables.${deliverableIndex}`);
  }, [formData.milestones, updateMilestone, markFieldAsTouched]);

  // Handle add/remove operations
  const handleAddMilestone = useCallback(() => {
    addMilestone();
  }, [addMilestone]);

  const handleRemoveMilestone = useCallback((index: number) => {
    removeMilestone(index);
    // Clear any related errors
    clearFieldError(`milestones.${index}`);
  }, [removeMilestone, clearFieldError]);

  const handleAddDeliverable = useCallback((milestoneIndex: number) => {
    const currentMilestone = formData.milestones[milestoneIndex];
    const updatedDeliverables = [...(currentMilestone.deliverables || []), ''];
    updateMilestone(milestoneIndex, 'deliverables', updatedDeliverables);
  }, [formData.milestones, updateMilestone]);

  const handleRemoveDeliverable = useCallback((milestoneIndex: number, deliverableIndex: number) => {
    const currentMilestone = formData.milestones[milestoneIndex];
    const updatedDeliverables = currentMilestone.deliverables.filter((_, index) => index !== deliverableIndex);
    updateMilestone(milestoneIndex, 'deliverables', updatedDeliverables);
    clearFieldError(`milestones.${milestoneIndex}.deliverables.${deliverableIndex}`);
  }, [formData.milestones, updateMilestone, clearFieldError]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    // Milestones are optional, so we can always proceed
    onNext();
  }, [onNext]);

  // Mark existing milestones as touched on mount
  useEffect(() => {
    formData.milestones?.forEach((milestone, milestoneIndex) => {
      if (milestone.milestone_name) {
        markFieldAsTouched(`milestones.${milestoneIndex}.milestone_name`);
      }
      if (milestone.planned_date) {
        markFieldAsTouched(`milestones.${milestoneIndex}.planned_date`);
      }
      if (milestone.milestone_description) {
        markFieldAsTouched(`milestones.${milestoneIndex}.milestone_description`);
      }
      if (milestone.notes) {
        markFieldAsTouched(`milestones.${milestoneIndex}.notes`);
      }
      milestone.deliverables?.forEach((_, deliverableIndex) => {
        markFieldAsTouched(`milestones.${milestoneIndex}.deliverables.${deliverableIndex}`);
      });
    });
  }, [formData.milestones, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Marcos do Projeto
      </h3>
      
      <div className="text-center mb-6">
        <p className="text-gray-600 mb-4">
          Defina marcos importantes do projeto para acompanhar o progresso.
        </p>
        <p className="text-sm text-gray-500">
          Marcos são opcionais - você pode pular esta etapa se não houver marcos específicos.
        </p>
      </div>

      {/* Existing Milestones */}
      {formData.milestones && formData.milestones.length > 0 && (
        <div className="space-y-6">
          {formData.milestones.map((milestone, milestoneIndex) => (
            <div key={milestoneIndex} className={`${designSystem.card} p-6 border-2 border-gray-200`}>
              <div className="flex justify-between items-start mb-4">
                <h4 className={`${designSystem.heading.h4} text-navy-700`}>
                  Marco {milestoneIndex + 1}
                </h4>
                <Button
                  type="button"
                  variant="outline"
                  size="small"
                  onClick={() => handleRemoveMilestone(milestoneIndex)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Milestone Name and Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <ValidatedInput
                  label="Nome do Marco"
                  name={`milestones.${milestoneIndex}.milestone_name`}
                  value={milestone.milestone_name || ''}
                  placeholder="Ex: Lançamento do projeto"
                  required
                  error={getFieldError(`milestones.${milestoneIndex}.milestone_name`)}
                  helperText="Nome descritivo do marco"
                  onChange={(e) => handleMilestoneFieldChange(milestoneIndex, 'milestone_name', e.target.value)}
                  onBlur={(e) => handleMilestoneFieldBlur(milestoneIndex, 'milestone_name', e.target.value)}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data Planejada
                  </label>
                  <div className="relative">
                    <ValidatedInput
                      type="date"
                      name={`milestones.${milestoneIndex}.planned_date`}
                      value={milestone.planned_date || ''}
                      error={getFieldError(`milestones.${milestoneIndex}.planned_date`)}
                      helperText="Quando este marco deve ser concluído"
                      onChange={(e) => handleMilestoneFieldChange(milestoneIndex, 'planned_date', e.target.value)}
                      onBlur={(e) => handleMilestoneFieldBlur(milestoneIndex, 'planned_date', e.target.value)}
                    />
                    <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Milestone Description */}
              <div className="mb-4">
                <ValidatedInput
                  label="Descrição do Marco"
                  type="textarea"
                  name={`milestones.${milestoneIndex}.milestone_description`}
                  value={milestone.milestone_description || ''}
                  placeholder="Descreva detalhes sobre este marco..."
                  rows={3}
                  maxLength={500}
                  error={getFieldError(`milestones.${milestoneIndex}.milestone_description`)}
                  helperText="Descreva o que será alcançado neste marco"
                  showCharCount
                  onChange={(e) => handleMilestoneFieldChange(milestoneIndex, 'milestone_description', e.target.value)}
                  onBlur={(e) => handleMilestoneFieldBlur(milestoneIndex, 'milestone_description', e.target.value)}
                />
              </div>

              {/* Deliverables */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Entregáveis
                  </label>
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => handleAddDeliverable(milestoneIndex)}
                    className="text-navy-600 hover:text-navy-700"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Adicionar
                  </Button>
                </div>
                
                {milestone.deliverables && milestone.deliverables.length > 0 && (
                  <div className="space-y-2">
                    {milestone.deliverables.map((deliverable, deliverableIndex) => (
                      <div key={deliverableIndex} className="flex items-start gap-2">
                        <div className="flex-1">
                          <ValidatedInput
                            name={`milestones.${milestoneIndex}.deliverables.${deliverableIndex}`}
                            value={deliverable}
                            placeholder="Ex: Relatório de progresso"
                            error={getFieldError(`milestones.${milestoneIndex}.deliverables.${deliverableIndex}`)}
                            helperText="Entregável específico deste marco"
                            onChange={(e) => handleDeliverableChange(milestoneIndex, deliverableIndex, e.target.value)}
                            onBlur={(e) => handleFieldBlur(`milestones.${milestoneIndex}.deliverables.${deliverableIndex}`, e.target.value)}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="small"
                          onClick={() => handleRemoveDeliverable(milestoneIndex, deliverableIndex)}
                          className="mt-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                
                <p className="text-xs text-gray-500 mt-1">
                  Adicione entregáveis específicos que serão produzidos neste marco
                </p>
              </div>

              {/* Notes */}
              <div>
                <ValidatedInput
                  label="Observações"
                  type="textarea"
                  name={`milestones.${milestoneIndex}.notes`}
                  value={milestone.notes || ''}
                  placeholder="Observações adicionais sobre este marco..."
                  rows={2}
                  maxLength={300}
                  error={getFieldError(`milestones.${milestoneIndex}.notes`)}
                  helperText="Informações adicionais ou considerações especiais"
                  showCharCount
                  onChange={(e) => handleMilestoneFieldChange(milestoneIndex, 'notes', e.target.value)}
                  onBlur={(e) => handleMilestoneFieldBlur(milestoneIndex, 'notes', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add New Milestone Button */}
      <div className="text-center">
        <Button
          type="button"
          variant="outline"
          onClick={handleAddMilestone}
          className="text-navy-600 hover:text-navy-700 border-navy-200 hover:border-navy-300"
        >
          Adicionar Marco
        </Button>
      </div>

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
        >
          Próximo
        </Button>
      </div>

      {/* Help Text */}
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm text-blue-800 font-medium">Dica sobre Marcos:</p>
            <p className="text-sm text-blue-700 mt-1">
              Marcos ajudam a acompanhar o progresso do projeto. Se você não tem marcos específicos definidos, pode pular esta etapa e adicionar marcos posteriormente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

Step6_Milestones.displayName = 'Step6_Milestones';

export default Step6_Milestones;