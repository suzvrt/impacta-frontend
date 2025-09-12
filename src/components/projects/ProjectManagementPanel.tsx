import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectManagementApi } from '../../services/projectManagementApi';
import {
  ProjectManagementPanel as ProjectManagementPanelType,
} from '../../interfaces/ProjectManagement';
import { Project } from '../../interfaces/Project';
import { projectApi } from '../../services/projectApi';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { NavigationHeader } from '../common/NavigationHeader';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Progress } from '../ui/Progress';
import { MilestonesTab } from './management-panel/MilestonesTab';
import { MetricsTab } from './management-panel/MetricsTab';
import { DocumentsTab } from './management-panel/DocumentsTab';
import { OverviewTab } from './management-panel/OverviewTab';
import { useToast } from '../../hooks/useToast';

export const ProjectManagementPanel: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [data, setData] = useState<ProjectManagementPanelType | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const projectId = id ? parseInt(id, 10) : 0;

  useEffect(() => {
    if (projectId) {
      loadProjectData();
    }
  }, [projectId]);

  const loadProjectData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load both panel data and project details
      const [panelData, projectData] = await Promise.all([
        projectManagementApi.getProjectManagementPanel(projectId),
        projectApi.getById(projectId)
      ]);
      
      setData(panelData);
      // Adapt API response to interface if needed
      setProject({
        ...projectData,
        specificCharacteristics: (projectData as any).specificCharacteristics ?? {},
      } as any);
    } catch (err) {
      console.error('Error loading project management panel:', err);
      setError('Erro ao carregar dados do projeto');
      showToast('Erro ao carregar dados do projeto', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDataUpdate = () => {
    loadProjectData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader showBack />
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader showBack />
        <div className="container mx-auto px-4 py-8">
          <Card className="p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Erro ao carregar projeto
            </h2>
            <p className="text-gray-600 mb-6">
              {error || 'Projeto não encontrado'}
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/projects')}
            >
              Voltar para Projetos
            </Button>
          </Card>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader showBack />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {data.projectName}
              </h1>
              <p className="text-gray-600 mt-2">
                Painel de Acompanhamento do Projeto
              </p>
            </div>
            <Badge className={getStatusColor(data.projectStatus)}>
              {getStatusLabel(data.projectStatus)}
            </Badge>
          </div>

          {/* Progress Overview */}
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-navy-700 mb-2">
                  {data.overallProgressPercentage}%
                </div>
                <div className="text-sm text-gray-600 mb-2">Progresso Geral</div>
                <Progress 
                  value={data.overallProgressPercentage} 
                  className="w-full"
                  showText={false}
                />
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-navy-700 mb-2">
                  {data.completedMilestones}/{data.totalMilestones}
                </div>
                <div className="text-sm text-gray-600">Marcos Concluídos</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-navy-700 mb-2">
                  {data.totalDocuments}
                </div>
                <div className="text-sm text-gray-600">Documentos</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-navy-700 mb-2">
                  {data.totalActivities}
                </div>
                <div className="text-sm text-gray-600">Atividades</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="milestones">Marcos</TabsTrigger>
            <TabsTrigger value="metrics">Métricas</TabsTrigger>
            <TabsTrigger value="documents">Documentos</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <OverviewTab 
              data={data} 
              project={project!}
              onDataUpdate={handleDataUpdate}
            />
          </TabsContent>

          <TabsContent value="milestones">
            <MilestonesTab 
              projectId={projectId}
              milestones={data.milestones}
              onDataUpdate={handleDataUpdate}
            />
          </TabsContent>

          <TabsContent value="metrics">
            <MetricsTab 
              projectId={projectId}
              metricProgress={data.metricProgress}
              onDataUpdate={handleDataUpdate}
            />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentsTab 
              projectId={projectId}
              documents={data.documents}
              milestones={data.milestones}
              onDataUpdate={handleDataUpdate}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
