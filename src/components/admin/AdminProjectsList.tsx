import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MagnifyingGlassIcon, 
  EyeIcon, 
  PencilIcon, 
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Select } from '../ui/Select';
import { Input } from '../ui/Input';
import { DropdownMenu } from '../common/DropdownMenu';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { Alert } from '../ui/Alert';
import { designSystem } from '../../styles/components';
import { adminProjectsApi } from '../../services/adminProjectsApi';
import { AdminProject, AdminProjectsFilters } from '../../interfaces/AdminProject';
import { useToast } from '../../hooks/useToast';

// Status Badge Component
const StatusBadge = ({ status }: { status: string }) => {
  const getStatusConfig = (status: string) => {
    const configs: Record<string, { label: string; className: string }> = {
      draft: {
        label: 'Rascunho',
        className: 'bg-gray-100 text-gray-800'
      },
      submitted: {
        label: 'Submetido',
        className: 'bg-blue-100 text-blue-800'
      },
      under_review: {
        label: 'Em Revisão',
        className: 'bg-yellow-100 text-yellow-800'
      },
      approved: {
        label: 'Aprovado',
        className: 'bg-green-100 text-green-800'
      },
      active: {
        label: 'Ativo',
        className: 'bg-green-100 text-green-800'
      },
      completed: {
        label: 'Concluído',
        className: 'bg-purple-100 text-purple-800'
      },
      rejected: {
        label: 'Rejeitado',
        className: 'bg-red-100 text-red-800'
      },
      suspended: {
        label: 'Suspenso',
        className: 'bg-orange-100 text-orange-800'
      }
    };
    return configs[status] || { label: status, className: 'bg-gray-100 text-gray-800' };
  };

  const config = getStatusConfig(status);
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
};

// Project Row Component
const ProjectRow = ({ 
  project, 
  onAction 
}: { 
  project: AdminProject; 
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'active':
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <XCircleIcon className="w-4 h-4 text-red-600" />;
      case 'under_review':
        return <ClockIcon className="w-4 h-4 text-yellow-600" />;
      case 'suspended':
        return <ExclamationTriangleIcon className="w-4 h-4 text-orange-600" />;
      default:
        return null;
    }
  };

  return (
    <tr className={designSystem.table.row}>
      <td className={designSystem.table.cell}>
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-gray-900 truncate">{project.name}</div>
            <div className="text-sm text-gray-500 truncate">{project.summary}</div>
            <div className="text-xs text-gray-400">{project.company.name}</div>
          </div>
        </div>
      </td>
      <td className={designSystem.table.cell}>
        <div className="flex items-center gap-2">
          {getStatusIcon(project.status)}
          <StatusBadge status={project.status} />
        </div>
      </td>
      <td className={designSystem.table.cell}>
        <div className="text-sm font-medium text-gray-900">
          {formatCurrency(project.totalAmountRequested)}
        </div>
      </td>
      <td className={designSystem.table.cell}>
        <div className="text-sm text-gray-900">
          {formatDate(project.createdAt)}
        </div>
        <div className="text-xs text-gray-500">
          {formatDate(project.updatedAt)}
        </div>
      </td>
      <td className={designSystem.table.cell}>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="small"
            onClick={() => onAction(project.id, 'view')}
            icon={<EyeIcon className="w-4 h-4" />}
          >
            Ver
          </Button>
          <DropdownMenu
            trigger={
              <Button variant="ghost" size="small">
                •••
              </Button>
            }
            items={[
              {
                label: 'Gerenciar',
                onClick: () => onAction(project.id, 'manage'),
                variant: 'default',
                icon: <PencilIcon className="w-4 h-4" />
              },
              // featured not supported currently
              {
                label: 'Aprovar',
                onClick: () => onAction(project.id, 'approve'),
                variant: 'default',
                disabled: project.status === 'approved' || project.status === 'active'
              },
              {
                label: 'Rejeitar',
                onClick: () => onAction(project.id, 'reject'),
                variant: 'danger',
                disabled: project.status === 'rejected'
              },
              {
                label: 'Suspender',
                onClick: () => onAction(project.id, 'suspend'),
                variant: 'warning',
                disabled: project.status === 'suspended' || project.status === 'draft'
              },
              {
                label: 'Reativar',
                onClick: () => onAction(project.id, 'reactivate'),
                variant: 'default',
                disabled: project.status !== 'suspended'
              },
              {
                label: 'Excluir',
                onClick: () => onAction(project.id, 'delete'),
                variant: 'danger',
                disabled: project.status !== 'draft' && project.status !== 'rejected'
              }
            ]}
            position="right"
          />
        </div>
      </td>
    </tr>
  );
};

export const AdminProjectsList: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [filters, setFilters] = useState<AdminProjectsFilters>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'DESC'
  });

  useEffect(() => {
    loadProjects();
  }, [filters]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await adminProjectsApi.getProjects(filters);
      setProjects(response.projects);
      setTotalProjects(response.total);
      setTotalPages(response.totalPages);
    } catch (err: any) {
      console.error('Error loading projects:', err);
      setError('Erro ao carregar projetos');
      showToast('Erro ao carregar projetos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (projectId: number, action: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    try {
      switch (action) {
        case 'view':
          navigate(`/projects/${projectId}`);
          break;
        case 'manage':
          navigate(`/projects/${projectId}/management-panel`);
          break;
        // no featured toggle currently
        case 'approve':
          await adminProjectsApi.updateProjectStatus(projectId, { 
            status: 'approved',
            reason: 'Aprovado pelo administrador'
          });
          showToast('Projeto aprovado com sucesso', 'success');
          await loadProjects();
          break;
        case 'reject':
          await adminProjectsApi.updateProjectStatus(projectId, { 
            status: 'rejected',
            reason: 'Rejeitado pelo administrador'
          });
          showToast('Projeto rejeitado com sucesso', 'success');
          await loadProjects();
          break;
        case 'suspend':
          await adminProjectsApi.updateProjectStatus(projectId, { 
            status: 'suspended',
            reason: 'Suspenso pelo administrador'
          });
          showToast('Projeto suspenso com sucesso', 'success');
          await loadProjects();
          break;
        case 'reactivate':
          await adminProjectsApi.updateProjectStatus(projectId, { 
            status: 'active',
            reason: 'Reativado pelo administrador'
          });
          showToast('Projeto reativado com sucesso', 'success');
          await loadProjects();
          break;
        case 'delete':
          if (confirm(`Tem certeza que deseja excluir o projeto "${project.name}"?`)) {
            await adminProjectsApi.deleteProject(projectId);
            showToast('Projeto excluído com sucesso', 'success');
            await loadProjects();
          }
          break;
        default:
          console.log('Action:', action, 'Project:', projectId);
      }
    } catch (err: any) {
      console.error('Error executing action:', err);
      showToast(err.response?.data?.message || `Erro ao executar ação: ${action}`, 'error');
    }
  };

  const handleFilterChange = (key: keyof AdminProjectsFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (newPage: number) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gerenciar Projetos</h2>
          <p className="text-gray-600">Visualize e gerencie todos os projetos da plataforma</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadProjects}>
            Atualizar
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Nome do projeto ou empresa..."
                value={filters.search || ''}
                onChange={(e) => handleFilterChange('search', e.target.value || undefined)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <Select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange('status', e.target.value || undefined)}
              options={[
                { value: '', label: 'Todos os status' },
                { value: 'draft', label: 'Rascunho' },
                { value: 'submitted', label: 'Submetido' },
                { value: 'under_review', label: 'Em Revisão' },
                { value: 'approved', label: 'Aprovado' },
                { value: 'active', label: 'Ativo' },
                { value: 'completed', label: 'Concluído' },
                { value: 'rejected', label: 'Rejeitado' },
                { value: 'suspended', label: 'Suspenso' }
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data Inicial
            </label>
            <Input
              type="date"
              value={filters.dateFrom || ''}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value || undefined)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data Final
            </label>
            <Input
              type="date"
              value={filters.dateTo || ''}
              onChange={(e) => handleFilterChange('dateTo', e.target.value || undefined)}
            />
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              onClick={() => setFilters({
                page: 1,
                limit: 20,
                sortBy: 'createdAt',
                sortOrder: 'DESC'
              })}
            >
              Limpar Filtros
            </Button>
          </div>
          <div className="text-sm text-gray-600">
            {totalProjects} projeto(s) encontrado(s)
          </div>
        </div>
      </Card>

      {/* Error State */}
      {error && (
        <Alert variant="error" title="Erro">
          {error}
        </Alert>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {/* Empty State */}
      {!loading && projects.length === 0 && !error && (
        <Card className="p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Nenhum projeto encontrado
          </h3>
          <p className="text-gray-600">
            Tente ajustar os filtros para encontrar projetos.
          </p>
        </Card>
      )}

      {/* Projects Table */}
      {projects.length > 0 && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className={designSystem.table.table}>
              <thead className={designSystem.table.header}>
                <tr>
                  <th className={designSystem.table.headerCell}>
                    Projeto
                  </th>
                  <th className={designSystem.table.headerCell}>
                    Status
                  </th>
                  <th className={designSystem.table.headerCell}>
                    Valor Solicitado
                  </th>
                  <th className={designSystem.table.headerCell}>
                    Data de Cadastro
                  </th>
                  <th className={designSystem.table.headerCell}>
                    Ações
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
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="small"
              disabled={filters.page === 1}
              onClick={() => handlePageChange(filters.page - 1)}
            >
              Anterior
            </Button>
            <span className="px-4 py-2 text-sm text-gray-600">
              Página {filters.page} de {totalPages}
            </span>
            <Button
              variant="outline"
              size="small"
              disabled={filters.page >= totalPages}
              onClick={() => handlePageChange(filters.page + 1)}
            >
              Próximo
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
