import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { milestonesSchema, type MilestonesData } from '../../lib/validators/project-schema';
import { Trash2, Plus, Calendar } from 'lucide-react';

interface Step6MilestonesProps {
  onNext: () => void;
  onBack: () => void;
}

const Step6_Milestones = memo(({ onNext, onBack }: Step6MilestonesProps) => {
  const { 
    formData, 
    setFormData, 
    setErrors,
    addMilestone,
    updateMilestone,
    removeMilestone
  } = useProjectFormStore();

  const {
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<MilestonesData>({
    resolver: zodResolver(milestonesSchema),
    mode: 'onBlur',
    defaultValues: {
      milestones: formData.milestones || []
    }
  });

  useEffect(() => {
    const hasProjectData = Array.isArray(formData.milestones) && formData.milestones.length > 0;
    if (hasProjectData) {
      reset({
        milestones: formData.milestones
      });
    }
  }, [formData.milestones, reset]);

  const onSubmit = (data: MilestonesData) => {
    setFormData(data);
    setErrors({});
    onNext();
  };

  const handleAddMilestone = () => {
    addMilestone();
  };

  const handleRemoveMilestone = (index: number) => {
    removeMilestone(index);
  };

  const handleUpdateMilestone = (index: number, field: string, value: any) => {
    updateMilestone(index, field as any, value);
  };

  const handleAddDeliverable = (milestoneIndex: number) => {
    const currentMilestone = formData.milestones[milestoneIndex];
    const updatedDeliverables = [...(currentMilestone.deliverables || []), ''];
    updateMilestone(milestoneIndex, 'deliverables', updatedDeliverables);
  };

  const handleUpdateDeliverable = (milestoneIndex: number, deliverableIndex: number, value: string) => {
    const currentMilestone = formData.milestones[milestoneIndex];
    const updatedDeliverables = [...currentMilestone.deliverables];
    updatedDeliverables[deliverableIndex] = value;
    updateMilestone(milestoneIndex, 'deliverables', updatedDeliverables);
  };

  const handleRemoveDeliverable = (milestoneIndex: number, deliverableIndex: number) => {
    const currentMilestone = formData.milestones[milestoneIndex];
    const updatedDeliverables = currentMilestone.deliverables.filter((_, index) => index !== deliverableIndex);
    updateMilestone(milestoneIndex, 'deliverables', updatedDeliverables);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Marco *
                  </label>
                  <Input
                    value={milestone.milestone_name || ''}
                    onChange={(e) => handleUpdateMilestone(milestoneIndex, 'milestone_name', e.target.value)}
                    placeholder="Ex: Lançamento do projeto"
                    className={errors.milestones?.[milestoneIndex]?.milestone_name ? 'border-red-500' : ''}
                  />
                  {errors.milestones?.[milestoneIndex]?.milestone_name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.milestones[milestoneIndex].milestone_name?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data Planejada
                  </label>
                  <div className="relative">
                    <Input
                      type="date"
                      value={milestone.planned_date || ''}
                      onChange={(e) => handleUpdateMilestone(milestoneIndex, 'planned_date', e.target.value)}
                      className={errors.milestones?.[milestoneIndex]?.planned_date ? 'border-red-500' : ''}
                    />
                    <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                  {errors.milestones?.[milestoneIndex]?.planned_date && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.milestones[milestoneIndex].planned_date?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição do Marco
                </label>
                <Textarea
                  value={milestone.milestone_description || ''}
                  onChange={(e) => handleUpdateMilestone(milestoneIndex, 'milestone_description', e.target.value)}
                  placeholder="Descreva detalhes sobre este marco..."
                  rows={3}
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
                      <div key={deliverableIndex} className="flex items-center gap-2">
                        <Input
                          value={deliverable}
                          onChange={(e) => handleUpdateDeliverable(milestoneIndex, deliverableIndex, e.target.value)}
                          placeholder="Ex: Relatório de progresso"
                          className="flex-1"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="small"
                          onClick={() => handleRemoveDeliverable(milestoneIndex, deliverableIndex)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Observações
                </label>
                <Textarea
                  value={milestone.notes || ''}
                  onChange={(e) => handleUpdateMilestone(milestoneIndex, 'notes', e.target.value)}
                  placeholder="Observações adicionais sobre este marco..."
                  rows={2}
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
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Marco
        </Button>
      </div>

      <div className="flex justify-between pt-6">
        <Button type="button" variant="outline" onClick={onBack}>
          Anterior
        </Button>
        
        <Button type="submit">
          Próximo
        </Button>
      </div>
    </form>
  );
});

Step6_Milestones.displayName = 'Step6_Milestones';

export default Step6_Milestones; 