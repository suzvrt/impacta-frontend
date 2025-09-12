import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Progress } from '../../ui/Progress';
import { Button } from '../../ui/Button';
import { ProjectManagementPanel, ActivityType } from '../../../interfaces/ProjectManagement';
import { Project } from '../../../interfaces/Project';
import { EditCoreDetailsModal } from './EditCoreDetailsModal';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface OverviewTabProps {
  data: ProjectManagementPanel;
  project: Project;
  onDataUpdate: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ data, project, onDataUpdate }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'delayed':
        return 'bg-red-100 text-red-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'Concluído';
      case 'in_progress':
      case 'in progress':
        return 'Em Andamento';
      case 'pending':
        return 'Pendente';
      case 'delayed':
        return 'Atrasado';
      case 'cancelled':
      case 'canceled':
        return 'Cancelado';
      case 'submitted':
        return 'Submetido';
      case 'approved':
        return 'Aprovado';
      case 'under_review':
        return 'Em Análise';
      case 'rejected':
        return 'Rejeitado';
      case 'draft':
        return 'Rascunho';
      default:
        return status;
    }
  };

  const getActivityIcon = (activityType: ActivityType) => {
    switch (activityType) {
      case ActivityType.MILESTONE_STATUS_CHANGE:
        return '🎯';
      case ActivityType.METRIC_UPDATE:
        return '📊';
      case ActivityType.DOCUMENT_UPLOAD:
        return '📄';
      case ActivityType.DOCUMENT_DELETE:
        return '🗑️';
      case ActivityType.PROJECT_STATUS_CHANGE:
        return '🔄';
      case ActivityType.COMMENT_ADDED:
        return '💬';
      case ActivityType.NOTE_ADDED:
        return '📝';
      default:
        return '📋';
    }
  };

  const getActivityLabel = (activityType: ActivityType) => {
    switch (activityType) {
      case ActivityType.MILESTONE_STATUS_CHANGE:
        return 'Status do Marco';
      case ActivityType.METRIC_UPDATE:
        return 'Métrica Atualizada';
      case ActivityType.DOCUMENT_UPLOAD:
        return 'Documento Enviado';
      case ActivityType.DOCUMENT_DELETE:
        return 'Documento Excluído';
      case ActivityType.PROJECT_STATUS_CHANGE:
        return 'Status do Projeto';
      case ActivityType.COMMENT_ADDED:
        return 'Comentário Adicionado';
      case ActivityType.NOTE_ADDED:
        return 'Nota Adicionada';
      default:
        return 'Atividade';
    }
  };

  return (
    <div className="space-y-6">
      {/* Project Header with Edit Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{data.projectName}</h2>
          <p className="text-gray-600">Status: <Badge className={getStatusColor(data.projectStatus)}>{getStatusLabel(data.projectStatus)}</Badge></p>
        </div>
        <Button
          onClick={() => setIsEditModalOpen(true)}
          variant="outline"
        >
          Editar Dados Gerais
        </Button>
      </div>

      {/* Project Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Informações do Projeto
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <Badge className={getStatusColor(data.projectStatus)}>
                {getStatusLabel(data.projectStatus)}
              </Badge>
            </div>
            {data.startDate && (
              <div className="flex justify-between">
                <span className="text-gray-600">Data de Início:</span>
                <span className="text-gray-900">
                  {format(new Date(data.startDate), 'dd/MM/yyyy', { locale: ptBR })}
                </span>
              </div>
            )}
            {data.endDate && (
              <div className="flex justify-between">
                <span className="text-gray-600">Data de Conclusão:</span>
                <span className="text-gray-900">
                  {format(new Date(data.endDate), 'dd/MM/yyyy', { locale: ptBR })}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Progresso Geral:</span>
              <span className="text-gray-900 font-semibold">
                {data.overallProgressPercentage}%
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Estatísticas
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Marcos Concluídos:</span>
              <span className="text-gray-900 font-semibold">
                {data.completedMilestones}/{data.totalMilestones}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Marcos em Andamento:</span>
              <span className="text-gray-900 font-semibold">
                {data.inProgressMilestones}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Documentos:</span>
              <span className="text-gray-900 font-semibold">
                {data.totalDocuments}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Atividades:</span>
              <span className="text-gray-900 font-semibold">
                {data.totalActivities}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Milestones Overview */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Resumo dos Marcos
        </h3>
        <div className="space-y-4">
          {data.milestones.map((milestone) => (
            <div key={milestone.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-medium text-gray-900">
                    {milestone.milestoneName}
                  </h4>
                  <Badge className={getStatusColor(milestone.status)}>
                    {getStatusLabel(milestone.status)}
                  </Badge>
                </div>
                {milestone.milestoneDescription && (
                  <p className="text-sm text-gray-600 mb-2">
                    {milestone.milestoneDescription}
                  </p>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>
                    Planejado: {format(new Date(milestone.plannedDate), 'dd/MM/yyyy', { locale: ptBR })}
                  </span>
                  {milestone.actualDate && (
                    <span>
                      Realizado: {format(new Date(milestone.actualDate), 'dd/MM/yyyy', { locale: ptBR })}
                    </span>
                  )}
                </div>
              </div>
              <div className="ml-4 flex flex-col items-center">
                <div className="text-sm text-gray-600 mb-1">
                  {milestone.completionPercentage}%
                </div>
                <Progress value={milestone.completionPercentage} className="w-24" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Atividades Recentes
        </h3>
        <div className="space-y-4">
          {data.activityLog.slice(0, 10).map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl">
                {getActivityIcon(activity.activityType)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">
                    {getActivityLabel(activity.activityType)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {format(new Date(activity.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {activity.activityDescription}
                </p>
                {activity.user && (
                  <p className="text-xs text-gray-500 mt-1">
                    por {activity.user.name}
                  </p>
                )}
              </div>
            </div>
          ))}
          {data.activityLog.length === 0 && (
            <p className="text-gray-500 text-center py-8">
              Nenhuma atividade registrada ainda.
            </p>
          )}
        </div>
      </Card>

      {/* Edit Core Details Modal */}
      <EditCoreDetailsModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        project={project}
        onSuccess={onDataUpdate}
      />
    </div>
  );
};
