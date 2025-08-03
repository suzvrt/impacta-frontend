import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/auth';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Alert } from '../components/ui/Alert';
import { MilestoneManagement } from '../components/project-tracking/MilestoneManagement';
import { FinancialTracking } from '../components/project-tracking/FinancialTracking';
import { DocumentHub } from '../components/project-tracking/DocumentHub';
import { TrackingHistory } from '../components/project-tracking/TrackingHistory';
import { useProjectTracking } from '../hooks/useProjectTracking';
// import { designSystem } from '../styles/components';

// Unused interface commented out to avoid TS error
// interface ProjectTrackingData { ... }

const ProjectTracking: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'milestones' | 'financials' | 'documents' | 'history'>('milestones');
  const [isDirty, setIsDirty] = useState(false);
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);

  const {
    data: trackingData,
    isLoading,
    error,
    updateTracking,
    isUpdating,
  } = useProjectTracking(projectId ? parseInt(projectId) : 0);

  // Check if user has access to this project
  useEffect(() => {
    if (trackingData && user) {
            const hasAccess = user.role === 'super_admin';
      
      if (!hasAccess) {
        navigate('/projects', { replace: true });
      }
    }
  }, [trackingData, user, navigate]);

  // Handle unsaved changes warning
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const handleSaveChanges = useCallback(async () => {
    if (!trackingData) return;

    try {
      await updateTracking({
        milestoneUpdates: [], // Will be populated by child components
        newExternalInvestments: [], // Will be populated by child components
        newDocuments: [], // Will be populated by child components
      });
      
      setIsDirty(false);
      setShowSaveConfirmation(false);
    } catch (error) {
      console.error('Failed to save changes:', error);
    }
  }, [trackingData, updateTracking]);

  const handleDiscardChanges = useCallback(() => {
    setIsDirty(false);
    setShowSaveConfirmation(false);
    // Reload data to reset any unsaved changes
    window.location.reload();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center h-screen">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader showBack />
        <div className="container mx-auto px-4 py-8">
          <Alert variant="error" title="Erro ao carregar dados">
            Não foi possível carregar os dados do projeto. Tente novamente.
          </Alert>
        </div>
      </div>
    );
  }

  if (!trackingData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader showBack />
        <div className="container mx-auto px-4 py-8">
          <Alert variant="error" title="Projeto não encontrado">
            O projeto solicitado não foi encontrado.
          </Alert>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'milestones', label: 'Marcos', icon: '📋' },
    { id: 'financials', label: 'Financeiro', icon: '💰' },
    { id: 'documents', label: 'Documentos', icon: '📁' },
    { id: 'history', label: 'Histórico', icon: '📊' },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader 
        showBack 
        actions={[
          {
            label: 'Salvar Alterações',
            variant: 'primary',
            onClick: () => setShowSaveConfirmation(true),
          },
        ]}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Project Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {trackingData.project.name}
              </h1>
              <p className="text-gray-600">
                Empresa: {trackingData.project.company.name}
              </p>
            </div>
            <Badge variant={trackingData.project.status === 'approved' ? 'success' : 'warning'}>
              {trackingData.project.status === 'approved' ? 'Aprovado' : 'Em Análise'}
            </Badge>
          </div>

          {/* Dirty State Indicator */}
          {isDirty && (
            <Alert variant="warning" title="Alterações não salvas">
              Você tem alterações não salvas. Clique em "Salvar Alterações" para persistir suas modificações.
            </Alert>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    py-2 px-1 border-b-2 font-medium text-sm
                    ${activeTab === tab.id
                      ? 'border-navy text-navy'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'milestones' && (
            <MilestoneManagement
              milestones={trackingData.milestones}
              onMilestoneUpdate={() => {
                // Handle milestone updates
                setIsDirty(true);
              }}
            />
          )}

          {activeTab === 'financials' && (
            <FinancialTracking
              externalInvestments={trackingData.externalInvestments}
              onInvestmentUpdate={() => {
                // Handle investment updates
                setIsDirty(true);
              }}
            />
          )}

          {activeTab === 'documents' && (
            <DocumentHub
              documents={trackingData.documents}
              onDocumentUpload={() => {
                // Handle document uploads
                setIsDirty(true);
              }}
            />
          )}

          {activeTab === 'history' && (
            <TrackingHistory 
              trackingHistory={[]} 
              isLoading={false} 
              onRefresh={async () => {}}
            />
          )}
        </div>
      </div>

      {/* Save Confirmation Modal */}
      {showSaveConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Salvar Alterações
            </h3>
            <p className="text-gray-600 mb-6">
              Tem certeza que deseja salvar todas as alterações feitas? Esta ação não pode ser desfeita.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                onClick={handleDiscardChanges}
                className="flex-1"
              >
                Descartar
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveChanges}
                loading={isUpdating}
                className="flex-1"
              >
                Salvar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectTracking; 