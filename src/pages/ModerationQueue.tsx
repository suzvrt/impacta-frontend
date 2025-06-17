import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PageLayout } from '../components/ui/PageLayout';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Alert } from '../components/ui/Alert';
import { designSystem } from '../styles/components';
import { messages } from '../i18n/messages';
import { 
  moderationApi, 
  ModerationProject, 
  ModerationQueueFilters,
  ApproveProjectData,
  RejectProjectData,
  AssignModeratorData
} from '../services/moderationApi';

// Home Icon Component
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

// Status Badge Component
const StatusBadge = ({ status }: { status: string }) => {
  const getStatusConfig = (status: string) => {
    const configs: Record<string, { label: string; className: string }> = {
      submitted: {
        label: messages.moderation.queue.status.submitted,
        className: designSystem.moderationStatus.submitted
      },
      under_review: {
        label: messages.moderation.queue.status.under_review,
        className: designSystem.moderationStatus.under_review
      },
      approved: {
        label: messages.moderation.queue.status.approved,
        className: designSystem.moderationStatus.approved
      },
      rejected: {
        label: messages.moderation.queue.status.rejected,
        className: designSystem.moderationStatus.rejected
      },
      changes_requested: {
        label: messages.moderation.queue.status.changes_requested,
        className: designSystem.moderationStatus.changes_requested
      }
    };
    return configs[status] || { label: status, className: designSystem.badge.secondary };
  };

  const config = getStatusConfig(status);
  return (
    <span className={`${designSystem.badge.base} ${config.className}`}>
      {config.label}
    </span>
  );
};

// Priority Badge Component
const PriorityBadge = ({ priority }: { priority: string }) => {
  const getPriorityConfig = (priority: string) => {
    const configs: Record<string, { label: string; className: string }> = {
      low: {
        label: messages.moderation.queue.priority.low,
        className: designSystem.moderationPriority.low
      },
      normal: {
        label: messages.moderation.queue.priority.normal,
        className: designSystem.moderationPriority.normal
      },
      high: {
        label: messages.moderation.queue.priority.high,
        className: designSystem.moderationPriority.high
      },
      urgent: {
        label: messages.moderation.queue.priority.urgent,
        className: designSystem.moderationPriority.urgent
      }
    };
    return configs[priority] || { label: priority, className: designSystem.badge.secondary };
  };

  const config = getPriorityConfig(priority);
  return (
    <span className={`${designSystem.badge.base} ${config.className}`}>
      {config.label}
    </span>
  );
};

// Quick Action Modals
const QuickApprovalModal = ({ 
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
        <h3 className="text-lg font-semibold text-green-600 mb-4">
          Aprovação Rápida
        </h3>
        <p className="text-secondary-700 mb-4">
          Aprovar <strong>"{projectName}"</strong>?
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Notas (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={2}
              placeholder="Comentários sobre a aprovação..."
            />
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="success" className="flex-1">
              Aprovar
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

const QuickRejectionModal = ({ 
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

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onConfirm({ rejectionReason: reason });
    setReason('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-red-600 mb-4">
          Rejeição Rápida
        </h3>
        <p className="text-secondary-700 mb-4">
          Rejeitar <strong>"{projectName}"</strong>?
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
              placeholder="Descreva o motivo da rejeição..."
              required
            />
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="danger" className="flex-1">
              Rejeitar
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

const QuickAssignModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  projectName 
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: AssignModeratorData) => void;
  projectName: string;
}) => {
  const [moderatorId, setModeratorId] = useState(1); // Default to admin
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({ 
      moderatorId,
      assignmentNotes: notes 
    });
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-primary-900 mb-4">
          Atribuir Moderador
        </h3>
        <p className="text-secondary-700 mb-4">
          Atribuir <strong>"{projectName}"</strong>?
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Moderador
            </label>
            <select
              value={moderatorId}
              onChange={(e) => setModeratorId(Number(e.target.value))}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value={1}>Administrador (você)</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Notas de Atribuição (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={2}
              placeholder="Comentários sobre a atribuição..."
            />
          </div>
          <div className="flex space-x-3">
            <Button type="submit" variant="primary" className="flex-1">
              Atribuir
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

// Project Row Component
const ProjectRow = ({ 
  project, 
  onAction 
}: { 
  project: ModerationProject; 
  onAction: (projectId: number, action: string) => void;
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatRelativeTime = (hours: number) => {
    if (hours < 1) return `${Math.round(hours * 60)}min atrás`;
    if (hours < 24) return `${Math.round(hours)}h atrás`;
    return `${Math.round(hours / 24)}d atrás`;
  };

  return (
    <tr className={designSystem.table.row}>
      <td className={designSystem.table.cell}>
        <div>
          <div className="font-semibold text-primary-900">{project.projectName}</div>
          <div className="text-sm text-secondary-600">{project.companyName}</div>
          <div className="text-xs text-secondary-500">
            {project.projectCity}, {project.projectState}
          </div>
        </div>
      </td>
      <td className={designSystem.table.cell}>
        <StatusBadge status={project.status} />
      </td>
      <td className={designSystem.table.cell}>
        <PriorityBadge priority={project.moderationPriority} />
      </td>
      <td className={designSystem.table.cell}>
        {formatCurrency(project.totalAmountRequested)}
      </td>
      <td className={designSystem.table.cell}>
        <div className="text-sm">
          {formatDate(project.submittedAt)}
        </div>
        <div className="text-xs text-secondary-500">
          {formatRelativeTime(project.hoursSinceSubmission)}
        </div>
      </td>
      <td className={designSystem.table.cell}>
        {project.reviewDeadline ? (
          <div className={`text-sm ${project.isOverdue ? 'text-red-600 font-semibold' : ''}`}>
            {formatDate(project.reviewDeadline)}
                            {project.isOverdue && <div className="text-xs">{messages.moderation.fields.overdue}</div>}
          </div>
        ) : (
          <span className="text-gray-400">-</span>
        )}
      </td>
      <td className={designSystem.table.cell}>
        {project.assignedModeratorName || (
                        <span className="text-gray-400">{messages.moderation.fields.unassigned}</span>
        )}
      </td>
      <td className={designSystem.table.cell}>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="small"
            onClick={() => onAction(project.id, 'review')}
          >
            {messages.moderation.queue.actions.review}
          </Button>
          <div className="relative group">
            <Button variant="ghost" size="small">
              •••
            </Button>
            <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-navy/20 py-2 min-w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <button 
                className={`${designSystem.moderation.actionButton} w-full text-left hover:bg-navy/5`}
                onClick={() => onAction(project.id, 'approve')}
              >
                {messages.moderation.queue.actions.approve}
              </button>
              <button 
                className={`${designSystem.moderation.actionButton} w-full text-left hover:bg-navy/5`}
                onClick={() => onAction(project.id, 'reject')}
              >
                {messages.moderation.queue.actions.reject}
              </button>
              <button 
                className={`${designSystem.moderation.actionButton} w-full text-left hover:bg-navy/5`}
                onClick={() => onAction(project.id, 'assign')}
              >
                {messages.moderation.queue.actions.assign}
              </button>
              <button 
                className={`${designSystem.moderation.actionButton} w-full text-left hover:bg-navy/5`}
                onClick={() => onAction(project.id, 'priority')}
              >
                {messages.moderation.queue.actions.changePriority}
              </button>
            </div>
          </div>
        </div>
      </td>
    </tr>
  );
};

export const ModerationQueue = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ModerationProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<ModerationQueueFilters>({
    page: 1,
    limit: 20,
    sortBy: 'submittedAt',
    sortOrder: 'DESC'
  });
  const [totalProjects, setTotalProjects] = useState(0);

  // Modal states
  const [approvalModal, setApprovalModal] = useState<{ isOpen: boolean; project: ModerationProject | null }>({ isOpen: false, project: null });
  const [rejectionModal, setRejectionModal] = useState<{ isOpen: boolean; project: ModerationProject | null }>({ isOpen: false, project: null });
  const [assignModal, setAssignModal] = useState<{ isOpen: boolean; project: ModerationProject | null }>({ isOpen: false, project: null });

  useEffect(() => {
    loadProjects();
  }, [filters]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const response = await moderationApi.getModerationQueue(filters);
      setProjects(response.projects || []);
      setTotalProjects(response.total || 0);
    } catch (err) {
      console.error('Error loading projects:', err);
      setError(messages.moderation.errors.loadFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (projectId: number, action: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    switch (action) {
      case 'review':
        navigate(`/moderation/review/${projectId}`);
        break;
      case 'approve':
        setApprovalModal({ isOpen: true, project });
        break;
      case 'reject':
        setRejectionModal({ isOpen: true, project });
        break;
      case 'assign':
        setAssignModal({ isOpen: true, project });
        break;
      case 'priority':
        // Navigate to full review page for priority changes
        navigate(`/moderation/review/${projectId}`);
        break;
      default:
        console.log('Action:', action, 'Project:', projectId);
    }
  };

  const handleQuickAction = async (actionType: string, projectId: number, data: any) => {
    try {
      setLoading(true);
      setError(null);

      switch (actionType) {
        case 'approve':
          await moderationApi.approveProject(projectId, data);
          break;
        case 'reject':
          await moderationApi.rejectProject(projectId, data);
          break;
        case 'assign':
          await moderationApi.assignModerator(projectId, data);
          break;
      }

      // Reload projects after action
      await loadProjects();
    } catch (err: any) {
      setError(err.message || `Erro ao executar ação: ${actionType}`);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof ModerationQueueFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  if (loading && projects.length === 0) {
    return (
      <PageLayout title={messages.moderation.queue.title}>
        <div className={designSystem.loading}>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy"></div>
          <p className="mt-4 text-navy">{messages.common.loading}</p>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout 
      title={messages.moderation.queue.title}
      subtitle={messages.moderation.queue.subtitle}
    >
      <div className="space-y-6">
        {/* Header with Navigation */}
        <div className="flex justify-between items-start">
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
            {/* Dashboard Button */}
            <Link to="/moderation">
              <Button variant="ghost">
                Dashboard
              </Button>
            </Link>
          </div>
          <div className="flex space-x-4">
            <Button variant="outline" onClick={loadProjects}>
              Atualizar
            </Button>
            <Button variant="primary">
              {messages.moderation.queue.actions.bulkActions}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className={designSystem.moderation.filterPanel}>
          <h3 className="font-semibold text-navy mb-4">
            {messages.moderation.queue.filters.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy mb-2">
                {messages.moderation.queue.filters.status}
              </label>
              <Select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value || undefined)}
                options={[
                  { value: '', label: 'Todos os status' },
                  { value: 'submitted', label: 'Submetido' },
                  { value: 'under_review', label: 'Em Revisão' },
                  { value: 'approved', label: 'Aprovado' },
                  { value: 'rejected', label: 'Rejeitado' },
                  { value: 'changes_requested', label: 'Alterações Solicitadas' }
                ]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy mb-2">
                {messages.moderation.queue.filters.priority}
              </label>
              <Select
                value={filters.priority || ''}
                onChange={(e) => handleFilterChange('priority', e.target.value || undefined)}
                options={[
                  { value: '', label: 'Todas as prioridades' },
                  { value: 'low', label: 'Baixa' },
                  { value: 'normal', label: 'Normal' },
                  { value: 'high', label: 'Alta' },
                  { value: 'urgent', label: 'Urgente' }
                ]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy mb-2">
                Ordenar por
              </label>
              <Select
                value={filters.sortBy || 'submittedAt'}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                options={[
                  { value: 'submittedAt', label: 'Data de Submissão' },
                  { value: 'moderationPriority', label: 'Prioridade' },
                  { value: 'totalAmountRequested', label: 'Valor' },
                  { value: 'reviewDeadline', label: 'Prazo' }
                ]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy mb-2">
                Ordem
              </label>
              <Select
                value={filters.sortOrder || 'DESC'}
                onChange={(e) => handleFilterChange('sortOrder', e.target.value as 'ASC' | 'DESC')}
                options={[
                  { value: 'DESC', label: 'Decrescente' },
                  { value: 'ASC', label: 'Crescente' }
                ]}
              />
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <Button 
              variant="ghost" 
              onClick={() => setFilters({ page: 1, limit: 20, sortBy: 'submittedAt', sortOrder: 'DESC' })}
            >
              {messages.moderation.queue.filters.clear}
            </Button>
            <div className="text-sm text-gray-600">
              {totalProjects} projetos encontrados
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="error" title={messages.common.error}>
            {error}
          </Alert>
        )}

        {/* Empty State */}
        {!loading && projects.length === 0 && !error && (
          <div className={designSystem.empty}>
            <h3 className="text-lg font-semibold text-navy mb-2">
              {messages.moderation.queue.empty}
            </h3>
            <p className="text-gray-600">
              {messages.moderation.queue.emptyDescription}
            </p>
          </div>
        )}

        {/* Projects Table */}
        {projects.length > 0 && (
          <div className={designSystem.table.container}>
            <table className="w-full">
              <thead className={designSystem.table.header}>
                <tr>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.project}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.status}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.priority}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.amount}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.submittedAt}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.deadline}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.moderator}
                  </th>
                  <th className={designSystem.table.headerCell}>
                    {messages.moderation.queue.columns.actions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                    onAction={handleAction}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalProjects > (filters.limit || 20) && (
          <div className="flex justify-center mt-8">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="small"
                disabled={filters.page === 1}
                onClick={() => handleFilterChange('page', (filters.page || 1) - 1)}
              >
                Anterior
              </Button>
              <span className="px-4 py-2 text-sm text-gray-600">
                Página {filters.page || 1} de {Math.ceil(totalProjects / (filters.limit || 20))}
              </span>
              <Button
                variant="outline"
                size="small"
                disabled={(filters.page || 1) >= Math.ceil(totalProjects / (filters.limit || 20))}
                onClick={() => handleFilterChange('page', (filters.page || 1) + 1)}
              >
                Próximo
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Action Modals */}
      <QuickApprovalModal
        isOpen={approvalModal.isOpen}
        onClose={() => setApprovalModal({ isOpen: false, project: null })}
        onConfirm={(data) => {
          if (approvalModal.project) {
            handleQuickAction('approve', approvalModal.project.id, data);
            setApprovalModal({ isOpen: false, project: null });
          }
        }}
        projectName={approvalModal.project?.projectName || ''}
      />
      
      <QuickRejectionModal
        isOpen={rejectionModal.isOpen}
        onClose={() => setRejectionModal({ isOpen: false, project: null })}
        onConfirm={(data) => {
          if (rejectionModal.project) {
            handleQuickAction('reject', rejectionModal.project.id, data);
            setRejectionModal({ isOpen: false, project: null });
          }
        }}
        projectName={rejectionModal.project?.projectName || ''}
      />
      
      <QuickAssignModal
        isOpen={assignModal.isOpen}
        onClose={() => setAssignModal({ isOpen: false, project: null })}
        onConfirm={(data) => {
          if (assignModal.project) {
            handleQuickAction('assign', assignModal.project.id, data);
            setAssignModal({ isOpen: false, project: null });
          }
        }}
        projectName={assignModal.project?.projectName || ''}
      />
    </PageLayout>
  );
}; 