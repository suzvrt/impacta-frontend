import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { AdvancedSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/AdvancedSelect';
import { Textarea } from '../../ui/Textarea';
import { Modal } from '../../ui/Modal';
import { ProjectMilestone, MilestoneStatus } from '../../../interfaces/ProjectManagement';
import { projectManagementApi } from '../../../services/projectManagementApi';
import { useToast } from '../../../hooks/useToast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface MilestonesTabProps {
  projectId: number;
  milestones: ProjectMilestone[];
  onDataUpdate: () => void;
}

export const MilestonesTab: React.FC<MilestonesTabProps> = ({ 
  milestones, 
  onDataUpdate 
}) => {
  const { showToast } = useToast();
  const [selectedMilestone, setSelectedMilestone] = useState<ProjectMilestone | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<MilestoneStatus>(MilestoneStatus.PENDING);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const getStatusColor = (status: MilestoneStatus) => {
    switch (status) {
      case MilestoneStatus.COMPLETED:
        return 'bg-green-100 text-green-800';
      case MilestoneStatus.IN_PROGRESS:
        return 'bg-blue-100 text-blue-800';
      case MilestoneStatus.PENDING:
        return 'bg-yellow-100 text-yellow-800';
      case MilestoneStatus.DELAYED:
        return 'bg-red-100 text-red-800';
      case MilestoneStatus.CANCELLED:
        return 'bg-gray-100 text-gray-800';
      case MilestoneStatus.REQUIRES_REVIEW:
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: MilestoneStatus) => {
    switch (status) {
      case MilestoneStatus.COMPLETED:
        return 'Concluído';
      case MilestoneStatus.IN_PROGRESS:
        return 'Em Andamento';
      case MilestoneStatus.PENDING:
        return 'Pendente';
      case MilestoneStatus.DELAYED:
        return 'Atrasado';
      case MilestoneStatus.CANCELLED:
        return 'Cancelado';
      case MilestoneStatus.REQUIRES_REVIEW:
        return 'Requer Revisão';
      default:
        return status;
    }
  };

  const handleUpdateStatus = (milestone: ProjectMilestone) => {
    setSelectedMilestone(milestone);
    setNewStatus(milestone.status);
    setNotes(milestone.notes || '');
    setIsUpdateModalOpen(true);
  };

  const handleSaveStatus = async () => {
    if (!selectedMilestone) return;

    try {
      setLoading(true);
      await projectManagementApi.updateMilestoneStatus(selectedMilestone.id, {
        status: newStatus,
        notes: notes.trim() || undefined,
      });
      
      showToast('Status do marco atualizado com sucesso', 'success');
      onDataUpdate();
      setIsUpdateModalOpen(false);
    } catch (error) {
      console.error('Error updating milestone status:', error);
      showToast('Erro ao atualizar status do marco', 'error');
    } finally {
      setLoading(false);
    }
  };

  const isOverdue = (plannedDate: Date) => {
    return new Date(plannedDate) < new Date() && !milestones.find(m => m.plannedDate === plannedDate)?.completedAt;
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Marcos do Projeto
          </h3>
          <div className="text-sm text-gray-600">
            {milestones.length} marco{milestones.length !== 1 ? 's' : ''} total
          </div>
        </div>

        <div className="space-y-4">
          {milestones.map((milestone) => (
            <div key={milestone.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium text-gray-900">
                      {milestone.milestoneName}
                    </h4>
                    <Badge className={getStatusColor(milestone.status)}>
                      {getStatusLabel(milestone.status)}
                    </Badge>
                    {isOverdue(milestone.plannedDate) && milestone.status !== MilestoneStatus.COMPLETED && (
                      <Badge className="bg-red-100 text-red-800">
                        Atrasado
                      </Badge>
                    )}
                  </div>
                  
                  {milestone.milestoneDescription && (
                    <p className="text-sm text-gray-600 mb-3">
                      {milestone.milestoneDescription}
                    </p>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Data Planejada:</span>
                      <div className="font-medium">
                        {format(new Date(milestone.plannedDate), 'dd/MM/yyyy', { locale: ptBR })}
                      </div>
                    </div>
                    
                    {milestone.actualDate && (
                      <div>
                        <span className="text-gray-500">Data Realizada:</span>
                        <div className="font-medium">
                          {format(new Date(milestone.actualDate), 'dd/MM/yyyy', { locale: ptBR })}
                        </div>
                      </div>
                    )}
                    
                    <div>
                      <span className="text-gray-500">Progresso:</span>
                      <div className="font-medium">
                        {milestone.completionPercentage}%
                      </div>
                    </div>
                  </div>

                  {milestone.deliverables && milestone.deliverables.length > 0 && (
                    <div className="mt-3">
                      <span className="text-sm text-gray-500">Entregas:</span>
                      <ul className="mt-1 text-sm text-gray-600">
                        {milestone.deliverables.map((deliverable, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <span className="text-gray-400">•</span>
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {milestone.notes && (
                    <div className="mt-3">
                      <span className="text-sm text-gray-500">Notas:</span>
                      <p className="text-sm text-gray-600 mt-1">
                        {milestone.notes}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                    <span>
                      Atualizado em: {format(new Date(milestone.updatedAt), 'dd/MM/yyyy', { locale: ptBR })}
                    </span>
                    {milestone.completedAt && (
                      <span>
                        Concluído em: {format(new Date(milestone.completedAt), 'dd/MM/yyyy', { locale: ptBR })}
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="small"
                  onClick={() => handleUpdateStatus(milestone)}
                  className="ml-4"
                >
                  Atualizar Status
                </Button>
              </div>
            </div>
          ))}

          {milestones.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">
                Nenhum marco definido para este projeto.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Update Status Modal */}
      <Modal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        title="Atualizar Status do Marco"
      >
        {selectedMilestone && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Marco
              </label>
              <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">
                {selectedMilestone.milestoneName}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Novo Status
              </label>
              <AdvancedSelect value={newStatus} onValueChange={(value) => setNewStatus(value as MilestoneStatus)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={MilestoneStatus.PENDING}>
                    Pendente
                  </SelectItem>
                  <SelectItem value={MilestoneStatus.IN_PROGRESS}>
                    Em Andamento
                  </SelectItem>
                  <SelectItem value={MilestoneStatus.COMPLETED}>
                    Concluído
                  </SelectItem>
                  <SelectItem value={MilestoneStatus.DELAYED}>
                    Atrasado
                  </SelectItem>
                  <SelectItem value={MilestoneStatus.REQUIRES_REVIEW}>
                    Requer Revisão
                  </SelectItem>
                  <SelectItem value={MilestoneStatus.CANCELLED}>
                    Cancelado
                  </SelectItem>
                </SelectContent>
              </AdvancedSelect>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notas (opcional)
              </label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Adicione observações sobre o status do marco..."
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsUpdateModalOpen(false)}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveStatus}
                disabled={loading}
              >
                {loading ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
