import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PageLayout } from '../components/ui/PageLayout';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { DocumentCard } from '../components/projects/DocumentCard';
import { messages } from '../i18n/messages';
import { 
  moderationApi, 
  ModerationProject, 
  ModerationLog,
  ApproveProjectData,
  RejectProjectData,
  RequestChangesData,
  UpdatePriorityData
} from '../services/moderationApi';
import { designSystem } from '../styles/components';

// Home Icon Component
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

// Modal Components
const ApprovalModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  projectName 
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: ApproveProjectData) => void;
  projectName: string;
}) => {
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({ approvalNotes: notes });
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-primary-900 mb-4">
          Aprovar Projeto
        </h3>
        <p className="text-secondary-700 mb-4">
          Você está prestes a aprovar o projeto <strong>"{projectName}"</strong>.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Notas de Aprovação (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={3}
              placeholder={messages.forms.placeholders.approvalComments}
            />
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="primary" className="flex-1">
              Confirmar Aprovação
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const RejectionModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  projectName 
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: RejectProjectData) => void;
  projectName: string;
}) => {
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [allowResubmission, setAllowResubmission] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onConfirm({ 
      rejectionReason: reason, 
      rejectionNotes: notes,
      allowResubmission 
    });
    setReason('');
    setNotes('');
    setAllowResubmission(true);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-red-600 mb-4">
          Rejeitar Projeto
        </h3>
        <p className="text-secondary-700 mb-4">
          Você está prestes a rejeitar o projeto <strong>"{projectName}"</strong>.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Motivo da Rejeição <span className="text-red-500">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={3}
              placeholder={messages.forms.placeholders.rejectionReason}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Notas Adicionais (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={2}
              placeholder={messages.forms.placeholders.additionalComments}
            />
          </div>
          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={allowResubmission}
                onChange={(e) => setAllowResubmission(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-secondary-700">
                Permitir reenvio do projeto
              </span>
            </label>
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="danger" className="flex-1">
              Confirmar Rejeição
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const RequestChangesModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  projectName 
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: RequestChangesData) => void;
  projectName: string;
}) => {
  const [changes, setChanges] = useState('');
  const [notes, setNotes] = useState('');
  const [deadline, setDeadline] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!changes.trim()) return;
    onConfirm({ 
      changesRequested: changes, 
      notes: notes,
      responseDeadline: deadline || undefined
    });
    setChanges('');
    setNotes('');
    setDeadline('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-orange-600 mb-4">
          Solicitar Alterações
        </h3>
        <p className="text-secondary-700 mb-4">
          Solicitar alterações no projeto <strong>"{projectName}"</strong>.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Alterações Necessárias <span className="text-red-500">*</span>
            </label>
            <textarea
              value={changes}
              onChange={(e) => setChanges(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={4}
              placeholder={messages.forms.placeholders.requiredChanges}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Prazo para Resposta (opcional)
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Notas Adicionais (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={2}
              placeholder="Comentários adicionais..."
            />
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="warning" className="flex-1">
              Solicitar Alterações
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PriorityModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  currentPriority 
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: UpdatePriorityData) => void;
  currentPriority: string;
}) => {
  const [priority, setPriority] = useState<'low' | 'normal' | 'high' | 'urgent'>(currentPriority as any);
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({ priority, reason });
    setReason('');
    onClose();
  };

  const priorityOptions = [
    { value: 'low', label: 'Baixa', color: 'text-green-600' },
    { value: 'normal', label: 'Normal', color: 'text-blue-600' },
    { value: 'high', label: 'Alta', color: 'text-orange-600' },
    { value: 'urgent', label: 'Urgente', color: 'text-red-600' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-primary-900 mb-4">
          Alterar Prioridade
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Nova Prioridade
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {priorityOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Motivo da Alteração (opcional)
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={3}
              placeholder="Descreva o motivo da alteração de prioridade..."
            />
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="primary" className="flex-1">
              Alterar Prioridade
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Main Component
export const ProjectReview = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<ModerationProject | null>(null);
  const [history, setHistory] = useState<ModerationLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Modal states
  const [approvalModal, setApprovalModal] = useState(false);
  const [rejectionModal, setRejectionModal] = useState(false);
  const [changesModal, setChangesModal] = useState(false);
  const [priorityModal, setPriorityModal] = useState(false);

  useEffect(() => {
    if (id) {
      loadProjectData();
    }
  }, [id]);

  const loadProjectData = async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const parsedId = Number(id);
      if (isNaN(parsedId) || parsedId <= 0) {
        setError('ID de projeto inválido');
        return;
      }
      
      const [projectData, historyData] = await Promise.all([
        moderationApi.getProjectForReview(parsedId),
        moderationApi.getProjectModerationHistory(parsedId)
      ]);
      
      setProject(projectData);
      setHistory(historyData);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar dados do projeto');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (actionType: string, data?: any) => {
    if (!project) return;

    try {
      setActionLoading(true);
      setError(null);

      switch (actionType) {
        case 'approve':
          await moderationApi.approveProject(project.id, data);
          break;
        case 'reject':
          await moderationApi.rejectProject(project.id, data);
          break;
        case 'request-changes':
          await moderationApi.requestChanges(project.id, data);
          break;
        case 'priority':
          await moderationApi.updatePriority(project.id, data);
          break;
      }

      // Reload data after action
      await loadProjectData();
    } catch (err: any) {
      setError(err.message || `Erro ao executar ação: ${actionType}`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <PageLayout title="Carregando...">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-divino-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando dados do projeto...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (error && !project) {
    return (
      <PageLayout title="Erro">
        <Alert variant="error">{error}</Alert>
        <div className="mt-4">
          <Button onClick={() => navigate('/moderation')} variant="outline">
            Voltar para Fila de Moderação
          </Button>
        </div>
      </PageLayout>
    );
  }

  if (!project) {
    return (
      <PageLayout title="Projeto não encontrado">
        <Alert variant="error">Projeto não encontrado</Alert>
        <div className="mt-4">
          <Button onClick={() => navigate('/moderation')} variant="outline">
            Voltar para Fila de Moderação
          </Button>
        </div>
      </PageLayout>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      submitted: 'bg-blue-100 text-blue-800',
      under_review: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      changes_requested: 'bg-orange-100 text-orange-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'bg-green-100 text-green-800',
      normal: 'bg-blue-100 text-blue-800',
      high: 'bg-orange-100 text-orange-800',
      urgent: 'bg-red-100 text-red-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  // Helper function to translate project status to Portuguese
  const getProjectStatusText = (status: string) => {
    return messages.projectDetails.status[status as keyof typeof messages.projectDetails.status] || status;
  };

  return (
    <PageLayout title="Revisão do Projeto" subtitle={project.projectName}>
      <div className="max-w-6xl mx-auto">
        {/* Header with Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            {/* Home Button */}
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <HomeIcon />
              <span>Página Inicial</span>
            </Button>
            {/* Back to Queue */}
            <Button 
              onClick={() => navigate('/moderation/queue')} 
              variant="ghost"
            >
              ← Voltar para Fila
            </Button>
            {/* Dashboard */}
            <Link to="/moderation">
              <Button variant="ghost">
                Dashboard
              </Button>
            </Link>
          </div>
          <div className="flex space-x-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
              {getProjectStatusText(project.status)}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(project.moderationPriority)}`}>
              {project.moderationPriority.toUpperCase()}
            </span>
          </div>
        </div>

        {error && <Alert variant="error" className="mb-4">{error}</Alert>}

        <div className={`${designSystem.responsive.gridThreeCol} lg:grid-cols-3`}>
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Info Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-primary-900 mb-4">
                {project.projectName}
              </h2>
              
              <div className={`${designSystem.responsive.gridTwoCol} mb-6`}>
                <div>
                  <h3 className="text-sm font-medium text-secondary-600 mb-1">{messages.moderation.fields.company}</h3>
                  <p className="text-primary-900">{project.companyName}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-secondary-600 mb-1">{messages.moderation.fields.cnpj}</h3>
                  <p className="text-primary-900">{project.companyCnpj}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-secondary-600 mb-1">{messages.moderation.fields.location}</h3>
                  <p className="text-primary-900">{project.projectCity}, {project.projectState}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-secondary-600 mb-1">Área de Impacto</h3>
                  <p className="text-primary-900">{project.primaryImpactArea}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-secondary-600 mb-1">{messages.moderation.fields.requestedAmount}</h3>
                  <p className="text-primary-900 text-lg font-semibold">
                    {formatCurrency(project.totalAmountRequested)}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-secondary-600 mb-1">{messages.moderation.fields.createdBy}</h3>
                  <p className="text-primary-900">{project.createdByName}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">{messages.moderation.fields.submissionDate}</h3>
                  <p className="text-divino-500">{formatDate(project.submittedAt)}</p>
                </div>
                {project.reviewDeadline && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">{messages.moderation.fields.reviewDeadline}</h3>
                    <p className={`${project.isOverdue ? 'text-red-600 font-semibold' : 'text-divino-500'}`}>
                      {formatDate(project.reviewDeadline)}
                      {project.isOverdue && ' (VENCIDO)'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Project Documents - Only show if documents exist */}
            {project.documents && project.documents.length > 0 && (
              <DocumentCard 
                documents={project.documents}
                className="bg-white rounded-lg shadow"
              />
            )}

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-divino-500 mb-4">
                {messages.moderation.fields.quickActions}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button
                  onClick={() => setApprovalModal(true)}
                  variant="success"
                  disabled={actionLoading}
                  className="w-full"
                >
                  Aprovar
                </Button>
                <Button
                  onClick={() => setRejectionModal(true)}
                  variant="danger"
                  disabled={actionLoading}
                  className="w-full"
                >
                  Rejeitar
                </Button>
                <Button
                  onClick={() => setChangesModal(true)}
                  variant="warning"
                  disabled={actionLoading}
                  className="w-full"
                >
                  Solicitar Alterações
                </Button>
                <Button
                  onClick={() => setPriorityModal(true)}
                  variant="outline"
                  disabled={actionLoading}
                  className="w-full"
                >
                  Alterar Prioridade
                </Button>
              </div>
            </div>

            {/* Moderation History */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-divino-500 mb-4">
                {messages.moderation.history.title}
              </h3>
              {history.length > 0 ? (
                <div className="space-y-4">
                  {history.map((log) => (
                    <div key={log.id} className="border-l-4 border-divino-500/20 pl-4 py-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-divino-500">
                          {messages.moderation.history.actions[log.action as keyof typeof messages.moderation.history.actions] || log.action.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className="text-sm text-gray-500">
                          {formatDate(log.createdAt)}
                        </span>
                      </div>
                      {log.moderatorName && (
                        <p className="text-sm text-gray-600">
                          por {log.moderatorName}
                        </p>
                      )}
                      {log.notes && (
                        <p className="text-sm text-gray-700 mt-1">
                          {log.notes}
                        </p>
                      )}
                      {log.reason && (
                        <p className="text-sm text-gray-700 mt-1">
                          <strong>Motivo:</strong> {log.reason}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">Nenhum histórico de moderação disponível.</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assignment Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-divino-500 mb-4">
                Atribuição
              </h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-1">
                    Moderador Responsável
                  </h4>
                  <p className="text-divino-500">
                    {project.assignedModeratorName || messages.moderation.fields.unassigned}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-1">
                    Tempo desde Submissão
                  </h4>
                  <p className="text-divino-500">
                    {project.hoursSinceSubmission < 24 
                      ? `${Math.round(project.hoursSinceSubmission)} horas`
                      : `${Math.round(project.hoursSinceSubmission / 24)} dias`
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-divino-500 mb-4">
                Estatísticas
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Ações de Moderação:</span>
                  <span className="font-medium text-divino-500">{project.totalModerationActions}</span>
                </div>
                {project.latestAction && (
                  <div>
                    <span className="text-gray-600">Última Ação:</span>
                    <p className="text-sm text-divino-500">
                      {project.latestAction} - {project.latestActionAt && formatDate(project.latestActionAt)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ApprovalModal
        isOpen={approvalModal}
        onClose={() => setApprovalModal(false)}
        onConfirm={(data) => handleAction('approve', data)}
        projectName={project.projectName}
      />
      
      <RejectionModal
        isOpen={rejectionModal}
        onClose={() => setRejectionModal(false)}
        onConfirm={(data) => handleAction('reject', data)}
        projectName={project.projectName}
      />
      
      <RequestChangesModal
        isOpen={changesModal}
        onClose={() => setChangesModal(false)}
        onConfirm={(data) => handleAction('request-changes', data)}
        projectName={project.projectName}
      />
      
      <PriorityModal
        isOpen={priorityModal}
        onClose={() => setPriorityModal(false)}
        onConfirm={(data) => handleAction('priority', data)}
        currentPriority={project.moderationPriority}
      />
    </PageLayout>
  );
}; 