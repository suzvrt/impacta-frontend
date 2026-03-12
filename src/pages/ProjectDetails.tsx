import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsApi } from '../services/api';

import type { ProjectWithStats, VideoPlatform } from '../interfaces/Project';
import type { BeneficiaryCompany } from '../interfaces/Company';
import type { User } from '../interfaces/Auth';
import { PageLoader } from '../components/common/PageLoader';
import { PageLayout } from '../components/ui/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ImpactScoreBar } from '../components/ui/ImpactScoreBar';
import { useToastContext } from '../components/ui';
import { ImpactScoreInfoModal } from '../components/modals/ImpactScoreInfoModal';
import { SDGBadge } from '../components/sdg/SDGBadge';
import { SDGShowcase } from '../components/sdg/SDGShowcase';
import { SDGInfoModal } from '../components/modals/SDGInfoModal';
import { ImageViewer } from '../components/modals/ImageViewer';
import { ProjectImagePlaceholder } from '../components/projects/ProjectImagePlaceholder';
import { VideoCard } from '../components/projects/VideoCard';
import { DocumentCard } from '../components/projects/DocumentCard';
import { MilestoneTimeline } from '../components/projects/MilestoneTimeline';
import { ProjectReport } from '../components/projects/ProjectReport';
import { ProjectDetailsSkeleton } from '../components/skeletons/ProjectDetailsSkeleton';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { calculateTemporaryImpactScore, getImpactScoreLabel } from '../utils/impactScore';
import { getImpactAreaLabel } from '../utils/labels';
import { tokenManager } from '../services/authApi';

/**
 * ProjectDetails Component with Progressive Loading
 * 
 * This component implements a progressive loading strategy to improve user experience
 * by loading project information in phases:
 * 
 * Phase 1 (Basic Info - ~100-200ms): Essential project data for immediate render
 * - Hero section, executive summary, key metrics, company info
 * 
 * Phase 2 (Detailed Info - ~300-500ms delay): Detailed project content
 * - Full description, methodology, objectives, images, videos, milestones, documents, SDGs
 * 
 * Phase 3 (Statistics - ~500ms delay): Heavy computational data
 * - Impact metrics, statistics, analytics data
 * 
 * Phase 4 (Report Status - ~600ms delay): Report generation status (if applicable)
 * 
 * Each phase shows skeleton loading until data is available, allowing users to start
 * reading basic information while detailed content loads in the background.
 */
export const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToastContext();
  const [project, setProject] = useState<ProjectWithStats | null>(null);
  const [company, setCompany] = useState<BeneficiaryCompany | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);
  const [showImpactInfo, setShowImpactInfo] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ url: string; altText?: string } | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportData, setReportData] = useState<any>(null);
  const [showReport, setShowReport] = useState(false);
  const [reportGenerationStatus, setReportGenerationStatus] = useState<{
    reportId: number | null;
    status: 'idle' | 'generating' | 'completed' | 'failed' | 'not_found';
    progress?: number;
    cloudinaryUrl?: string;
    filename?: string;
    errorMessage?: string;
    estimatedCompletion?: string;
    message?: string;
  }>({ reportId: null, status: 'idle' });
  const [statusPollingInterval, setStatusPollingInterval] = useState<NodeJS.Timeout | null>(null);

  // Progressive loading states
  const [loadingStates, setLoadingStates] = useState({
    basic: true,
    detailed: true,
    statistics: true,
  });

  const [basicInfoLoaded, setBasicInfoLoaded] = useState(false);
  const [detailedInfoLoaded, setDetailedInfoLoaded] = useState(false);


  // Prefer backend impactScore if present; fallback to temporary helper
  const impactScore = project
    ? (typeof project.impactScore === 'number' ? project.impactScore : calculateTemporaryImpactScore(project))
    : 0;

  useEffect(() => {
    const fetchProjectDetailsProgressively = async () => {
      if (!id) return;

      const parsedId = parseInt(id);
      if (isNaN(parsedId) || parsedId <= 0) {
        setError('ID de projeto inválido');
        setLoading(false);
        return;
      }

      try {
        // Phase 1: Load basic info first (fastest) with timeout
        setLoadingStates(prev => ({ ...prev, basic: true }));
        
        const basicResponse = await Promise.race([
          projectsApi.getBasicInfo(parsedId),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Basic info timeout')), 10000)
          )
        ]) as any;
        
        if (basicResponse) {
          setProject(basicResponse.project as ProjectWithStats);
          setCompany(basicResponse.company);
          setBasicInfoLoaded(true);
          setLoadingStates(prev => ({ ...prev, basic: false }));
          setLoading(false); // Allow UI to render basic info immediately
        } else {
          setError('Projeto não encontrado');
          setLoading(false);
          return;
        }

        // Phase 2: Load detailed info (medium priority) with timeout
        setTimeout(async () => {
          try {
            setLoadingStates(prev => ({ ...prev, detailed: true }));
            
            const detailedResponse = await Promise.race([
              projectsApi.getDetailedInfo(parsedId),
              new Promise((_, reject) => 
                setTimeout(() => reject(new Error('Detailed info timeout')), 15000)
              )
            ]) as any;
            
            if (detailedResponse) {
              setProject(prev => prev ? { ...prev, ...detailedResponse } : null);
              setDetailedInfoLoaded(true);
            }
          } catch (err) {
            console.warn('Error loading detailed project info:', err);
            // Don't show error to user, just log it
          } finally {
            setLoadingStates(prev => ({ ...prev, detailed: false }));
          }
        }, 100); // Small delay to ensure basic UI renders first

        // Phase 3: Load statistics and heavy data (lowest priority) with timeout
        setTimeout(async () => {
          try {
            setLoadingStates(prev => ({ ...prev, statistics: true }));
            
            const statisticsResponse = await Promise.race([
              projectsApi.getStatistics(parsedId),
              new Promise((_, reject) => 
                setTimeout(() => reject(new Error('Statistics timeout')), 20000)
              )
            ]) as any;
            
            if (statisticsResponse) {
              setProject(prev => prev ? { 
                ...prev, 
                statistics: statisticsResponse.statistics,
                impactMetrics: statisticsResponse.impactMetrics 
              } : null);
            }
          } catch (err) {
            console.warn('Error loading project statistics:', err);
            // Don't show error to user, just log it
          } finally {
            setLoadingStates(prev => ({ ...prev, statistics: false }));
          }
        }, 200);

        // Phase 4: Check report status (if user has access)
        setTimeout(async () => {
          const user = tokenManager.getUserData();
          if (user && (user.role === 'admin' || user.role === 'super_admin' || user.role === 'investor_company')) {
            try {
              const reportStatus = await projectsApi.getReportStatus(parsedId);
              if (reportStatus.status === 'completed' && reportStatus.cloudinaryUrl) {
                setReportGenerationStatus({
                  reportId: reportStatus.reportId,
                  status: 'completed',
                  cloudinaryUrl: reportStatus.cloudinaryUrl,
                  filename: reportStatus.filename,
                  message: 'Relatório disponível para download'
                });
              } else if (reportStatus.status === 'generating' || reportStatus.status === 'processing') {
                setReportGenerationStatus({
                  reportId: reportStatus.reportId,
                  status: 'generating',
                  progress: reportStatus.progress,
                  message: 'Relatório sendo gerado...'
                });
                startStatusPolling();
              } else if (reportStatus.status === 'not_found') {
                // No report exists yet - this is normal, user can generate one
                setReportGenerationStatus({
                  reportId: null,
                  status: 'idle'
                });
              }
            } catch (reportError: any) {
              // Only log unexpected errors, not "report not found" which is normal
              console.warn('Error checking report status:', reportError);
            }
          }
        }, 300);

      } catch (err: any) {
        console.error('Error fetching basic project details:', err);
        
        // More specific error messages based on error type
        if (err.message?.includes('timeout')) {
          setError('O carregamento está demorando mais que o esperado. Tente recarregar a página.');
        } else if (err.message?.includes('Network Error') || err.code === 'NETWORK_ERROR') {
          setError('Erro de conexão. Verifique sua internet e tente novamente.');
        } else if (err.response?.status === 404) {
          setError('Projeto não encontrado.');
        } else if (err.response?.status >= 500) {
          setError('Erro interno do servidor. Tente novamente em alguns instantes.');
        } else {
          setError('Erro ao carregar detalhes do projeto. Tente novamente em alguns instantes.');
        }
        
        setLoading(false);
      }
    };

    // Check current user authentication
    const user = tokenManager.getUserData();
    setCurrentUser(user);

    fetchProjectDetailsProgressively();
  }, [id]);

  // Helper functions
  const formatImpactArea = (area: string) => {
    return getImpactAreaLabel(area);
  };

  const formatDisbursementMethod = (method: string) => {
    return messages.projectDetails.disbursementMethods[method as keyof typeof messages.projectDetails.disbursementMethods] ||
      method.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getProjectStatusStyle = (status: string) => {
    return designSystem.projectStatus[status as keyof typeof designSystem.projectStatus] ||
      designSystem.projectStatus.draft;
  };

  const getStatusText = (status: string) => {
    return messages.projectDetails.status[status as keyof typeof messages.projectDetails.status] ||
      status.replace(/_/g, ' ').toUpperCase();
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return messages.projectDetails.notDefined;
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  // Check if current user can edit this project
  const canEditProject = () => {
    if (!currentUser || !project) return false;

    // Admins and super admins can edit any project
    if (currentUser.role === 'admin' || currentUser.role === 'super_admin') {
      return true;
    }

    // Company users can edit their own projects in specific statuses
    if (currentUser.role === 'company' && project.beneficiaryCompanyId === currentUser.companyId) {
      // Can edit drafts, submitted, approved, under_review, and rejected projects
      const editableStatuses = ['draft', 'submitted', 'approved', 'under_review', 'rejected'];
      return editableStatuses.includes(project.status);
    }

    return false;
  };

  // Determine if current user is an investor (eligible for investment CTA)
  const isInvestorUser = currentUser?.role === 'investor_company';

  // Start asynchronous report generation
  const startReportGeneration = async () => {
    if (!project?.id) {
      console.warn('Cannot start report generation: project not available');
      return;
    }

    try {
      setReportLoading(true);
      setReportError(null);
      setReportGenerationStatus({ reportId: null, status: 'generating' });

      await projectsApi.startReportGeneration(project.id);
      setReportGenerationStatus({
        reportId: null,
        status: 'generating',
        message: 'Relatório sendo gerado em segundo plano...',
      });

      // Start polling for status
      startStatusPolling();

    } catch (e: any) {
      console.error('Failed to start report generation:', e);
      setReportError(e.message || 'Erro ao iniciar geração do relatório. Tente novamente.');
      setReportGenerationStatus({ reportId: null, status: 'idle' });
    } finally {
      setReportLoading(false);
    }
  };

  // Poll for report generation status
  const startStatusPolling = () => {
    if (!project?.id) {
      console.warn('Cannot start polling: project ID not available');
      return;
    }

    // Clear any existing polling
    if (statusPollingInterval) {
      clearTimeout(statusPollingInterval);
      setStatusPollingInterval(null);
    }

    const pollStatus = async () => {
      try {
        if (!project?.id) return;
        
        // Use the general status endpoint to check the latest report for this project
        const data = await projectsApi.getReportStatus(project.id);

        setReportGenerationStatus({
          reportId: data.reportId,
          status: data.status as 'idle' | 'generating' | 'completed' | 'failed' | 'not_found',
          progress: data.progress,
          cloudinaryUrl: data.cloudinaryUrl,
          filename: data.filename,
          errorMessage: data.errorMessage,
          estimatedCompletion: data.estimatedCompletion,
          message: data.message,
        });

        // Stop polling if completed or failed (handled by adaptive polling)
      } catch (error: any) {
        console.error('Error polling status:', error);
        setReportError(error.message || 'Erro ao verificar status do relatório.');
        setReportGenerationStatus({ reportId: null, status: 'idle' });

        if (statusPollingInterval) {
          clearTimeout(statusPollingInterval);
          setStatusPollingInterval(null);
        }
      }
    };

    // Poll with adaptive intervals: fast at first, then slower
    let pollCount = 0;
    const pollWithAdaptiveInterval = () => {
      pollCount++;
      pollStatus();

      // Stop polling if completed or failed
      if (reportGenerationStatus.status === 'completed' || reportGenerationStatus.status === 'failed') {
        if (statusPollingInterval) {
          clearTimeout(statusPollingInterval);
          setStatusPollingInterval(null);
        }
        return;
      }

      // Adaptive polling: fast for first 10 seconds, then slower
      const delay = pollCount <= 3 ? 1000 : 3000; // 1s for first 3 polls, then 3s
      const timeout = setTimeout(pollWithAdaptiveInterval, delay);
      setStatusPollingInterval(timeout);
    };

    // Start with immediate poll
    pollWithAdaptiveInterval();
  };

  // Download completed report using new simplified endpoint
  const downloadCompletedReport = async () => {
    if (!project) return;

    try {
      await projectsApi.downloadReport(project.id);
    } catch (error: any) {
      console.error('Failed to download report:', error);
      setReportError(error.message || 'Erro ao baixar relatório. Tente novamente.');
    }
  };

  // Cleanup polling on unmount
  useEffect(() => {
    return () => {
      if (statusPollingInterval) {
        clearInterval(statusPollingInterval);
      }
    };
  }, [statusPollingInterval]);

  // Determine if current user can manage this specific project (beneficiary owner or admins)
  const canManageProject = (
    currentUser?.role === 'admin' ||
    currentUser?.role === 'super_admin' ||
    (
      currentUser?.role === 'company' &&
      Number(project?.beneficiaryCompanyId) === Number(currentUser?.companyId)
    )
  );

  // Check if project is in a non-draft editable status
  const isNonDraftEditable = () => {
    if (!project) return false;
    const nonDraftStatuses = ['submitted', 'approved', 'under_review', 'rejected'];
    return nonDraftStatuses.includes(project.status);
  };

  // Handle edit button click - now redirects to management panel
  const handleEditProject = () => {
    if (project && canEditProject()) {
      navigate(`/projects/${project.id}/management`);
    }
  };

  if (loading) {
    return (
      <PageLoader
        message="Carregando detalhes do projeto..."
        variant="page"
      />
    );
  }

  if (error || !project) {
    const handleRetry = () => {
      setError(null);
      setLoading(true);
      // Re-trigger the useEffect by changing a dependency
      window.location.reload();
    };

    return (
      <PageLayout
        title={messages.projectDetails.aboutProject}
      >
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="mb-4">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className={designSystem.heading.h3}>{error || messages.projectDetails.projectNotFound}</p>
            </div>
            
            {error && (
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">
                  {error.includes('timeout') 
                    ? 'O carregamento está demorando mais que o esperado.'
                    : error.includes('conexão')
                    ? 'Verifique sua conexão com a internet.'
                    : 'Algo deu errado ao carregar os dados do projeto.'
                  }
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={handleRetry}
                    variant="primary"
                    size="default"
                    className="flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Tentar Novamente
                  </Button>
                  
                  <Button
                    onClick={() => window.history.back()}
                    variant="secondary"
                    size="default"
                  >
                    Voltar
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      {basicInfoLoaded ? (
        <div className="relative rounded-xl overflow-hidden mb-8">
          <ProjectImagePlaceholder
            src={project!.imageUrl || project!.primaryImageUrl}
            alt={project!.name}
            projectName={project!.name}
            size="lg"
            variant="hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 to-transparent">
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className={designSystem.badge.primary}>
                  {formatImpactArea(project!.primaryImpactArea)}
                </span>
                <span className={getProjectStatusStyle(project!.status)}>
                  {getStatusText(project!.status)}
                </span>
                {/* Editable Status Indicators */}
                {project!.status === 'draft' && canEditProject() && (
                  <span className={designSystem.badge.draft}>
                    {messages.projectDetails.status.draft}
                  </span>
                )}
                {isNonDraftEditable() && canEditProject() && (
                  <span className={designSystem.badge.editable}>
                    {messages.projectDetails.editable}
                  </span>
                )}
              </div>
              <h1 className={`${designSystem.responsive.textTitle} text-white mb-2`}>{project!.name}</h1>
              <p className="text-white/90 text-lg">{project!.projectCity}, {project!.projectState}</p>
            </div>
          </div>
        </div>
      ) : (
        <ProjectDetailsSkeleton section="hero" />
      )}

      {/* Executive Summary */}
      {basicInfoLoaded ? (
        <Card className="mb-6 sm:mb-8">
          <div className="flex items-start justify-between mb-4">
            <h2 className={designSystem.heading.h2}>{messages.projectDetails.executiveSummary}</h2>
            {canEditProject() && (
              <Button
                onClick={handleEditProject}
                variant="secondary"
                size="small"
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                }
                iconPosition="left"
              >
                Editar
              </Button>
            )}
          </div>
          <p className={`${designSystem.heading.body} text-lg leading-relaxed`}>
            {project!.executiveSummary}
          </p>
          {canEditProject() && project!.status === 'draft' && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium text-blue-800">Projeto em Rascunho</span>
              </div>
              <p className="text-sm text-blue-700">
                Este projeto ainda está em rascunho. Você pode editá-lo e submetê-lo para avaliação quando estiver pronto.
              </p>
              <Button
                onClick={handleEditProject}
                variant="primary"
                size="small"
                className="mt-3"
              >
                Continuar Editando
              </Button>
            </div>
          )}
          {canEditProject() && isNonDraftEditable() && (
            <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="text-sm font-medium text-orange-800">Projeto Editável</span>
              </div>
              <p className="text-sm text-orange-700">
                <strong>Atenção:</strong> Ao editar este projeto, ele voltará para o status "Submetido" e precisará passar por nova avaliação. As alterações não são salvas automaticamente.
              </p>
              <Button
                onClick={handleEditProject}
                variant="warning"
                size="small"
                className="mt-3"
              >
                Gerenciar Projeto
              </Button>
            </div>
          )}
        </Card>
      ) : (
        <ProjectDetailsSkeleton section="summary" />
      )}

      {/* Project Images Gallery - Only show if images exist */}
      {detailedInfoLoaded && project && project.images && project.images.length > 1 ? (
        <Card className="mb-6 sm:mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>Galeria de Imagens</h3>
          <div className={designSystem.responsive.gridGallery}>
            {project.images
              .filter(image => !image.isPrimary) // Don't show primary image again
              .map((image, index) => (
                <div 
                  key={image.id} 
                  className="aspect-video bg-gray-100 rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedImage({ url: image.url, altText: image.altText })}
                  role="button"
                  tabIndex={0}
                  aria-label={`Visualizar imagem ${index + 1}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedImage({ url: image.url, altText: image.altText });
                    }
                  }}
                >
                  <img
                    src={image.url}
                    alt={image.altText || `Imagem do projeto ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    loading="lazy"
                  />
                </div>
              ))}
          </div>
          {project.images.length > 5 && (
            <p className="text-sm text-gray-600 mt-4 text-center">
              Mostrando {Math.min(project.images.length - 1, 8)} de {project.images.length - 1} imagens adicionais
            </p>
          )}
        </Card>
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="gallery" />
      )}

      {/* Video Card - Only show if video exists */}
      {detailedInfoLoaded && project && project.promotionalVideoUrl && project.promotionalVideoPlatform && project.promotionalVideoEmbedId ? (
        <VideoCard
          videoUrl={project.promotionalVideoUrl}
          platform={project.promotionalVideoPlatform as VideoPlatform}
          embedId={project.promotionalVideoEmbedId}
          description={project.promotionalVideoDescription}
          className="mb-6 sm:mb-8"
        />
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="video" />
      )}

      {/* Key Metrics */}
      {basicInfoLoaded ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-4 border-2 border-impacta-500/10 shadow-sm">
            <p className="text-sm text-impacta-500/80 font-medium mb-1">{messages.projectDetails.investmentTarget}</p>
            <p className="text-2xl font-bold text-impacta-500">
              {formatCurrency(project!.totalAmountRequested)}
            </p>
          </div>

          {project!.estimatedBeneficiaries && (
            <div className="bg-white rounded-xl p-4 border-2 border-impacta-500/10 shadow-sm">
              <p className="text-sm text-impacta-500/80 font-medium mb-1">{messages.projectDetails.estimatedBeneficiaries}</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatNumber(project!.estimatedBeneficiaries)}
              </p>
            </div>
          )}

          {project!.durationMonths && (
            <div className="bg-white rounded-xl p-4 border-2 border-impacta-500/10 shadow-sm">
              <p className="text-sm text-impacta-500/80 font-medium mb-1">{messages.projectDetails.duration}</p>
              <p className="text-2xl font-bold text-blue-600">
                {project!.durationMonths} {messages.projectDetails.months}
              </p>
            </div>
          )}

          <div className="bg-white rounded-xl p-4 border-2 border-impacta-500/10 shadow-sm">
            <p className="text-sm text-impacta-500/80 font-medium mb-1">{messages.projectDetails.disbursementMethod}</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatDisbursementMethod(project!.preferredDisbursementMethod)}
            </p>
          </div>
        </div>
      ) : (
        <ProjectDetailsSkeleton section="metrics" />
      )}

      {/* Report Download - For all authenticated users */}
      {currentUser && (
        <Card className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-impacta-500/10 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-impacta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className={designSystem.heading.h3}>Relatório de Impacto</h3>
              </div>
              <div className="space-y-2">
                <p className={`${designSystem.heading.body} text-gray-600`}>
                  {(currentUser.role === 'admin' || currentUser.role === 'super_admin') 
                    ? 'Relatório completo com análise narrativa por ODS, métricas de impacto e progresso do projeto.' 
                    : project.status === 'completed'
                      ? 'Para acessar o relatório detalhado com métricas de impacto, você precisa ter investido neste projeto.'
                      : 'Invista neste projeto para ter acesso ao relatório detalhado com análise por ODS e métricas de impacto.'}
                </p>
                {(currentUser.role === 'admin' || currentUser.role === 'super_admin' || 
                  (currentUser.role === 'investor_company' && (project.status === 'approved' || project.status === 'completed'))) && (
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>~30-60 segundos para gerar</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span>Formato PDF</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>Análise por IA</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {reportError && (
                <span className="text-sm text-red-600 mr-2">{reportError}</span>
              )}

              {/* Show status messages based on report generation state */}
              {reportGenerationStatus.status === 'generating' && (
                <div className="flex flex-col gap-3 min-w-[250px]">
                  <div className="flex items-center gap-2 text-blue-600">
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span className="text-sm font-medium">
                      {reportGenerationStatus.message || 'Gerando relatório...'}
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  {typeof reportGenerationStatus.progress === 'number' && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Progresso</span>
                        <span>{reportGenerationStatus.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${reportGenerationStatus.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  {/* Estimated Completion */}
                  {reportGenerationStatus.estimatedCompletion && (
                    <div className="text-xs text-gray-500">
                      Conclusão estimada: {new Date(reportGenerationStatus.estimatedCompletion).toLocaleTimeString()}
                    </div>
                  )}
                </div>
              )}

              {reportGenerationStatus.status === 'completed' && reportGenerationStatus.cloudinaryUrl && (
                <Button
                  variant="success"
                  size="small"
                  onClick={downloadCompletedReport}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  iconPosition="left"
                >
                  Baixar Relatório
                </Button>
              )}

              {reportGenerationStatus.status === 'failed' && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-red-600">
                    {reportGenerationStatus.errorMessage || 'Falha na geração do relatório'}
                  </span>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={startReportGeneration}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    }
                    iconPosition="left"
                  >
                    Tentar Novamente
                  </Button>
                </div>
              )}

              {/* Show generate button if no report is being generated and user has access */}
              {(currentUser.role === 'admin' || currentUser.role === 'super_admin' ||
                (currentUser.role === 'investor_company' && (project.status === 'approved' || project.status === 'completed'))) &&
               reportGenerationStatus.status === 'idle' ? (
                <Button
                  variant="primary"
                  size="small"
                  loading={reportLoading}
                  onClick={startReportGeneration}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  iconPosition="left"
                >
                  Gerar Relatório
                </Button>
              ) : (
                // Show investment button only for users without report access and project is not completed
                project.status !== 'completed' && (
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() => {
                      if (project.status === 'approved' && currentUser.role === 'investor_company') {
                        window.location.href = `/projects/${project.id}/invest`;
                      } else {
                        toast.warning('Projeto Não Aprovado', 'Este projeto precisa estar aprovado para receber investimentos.');
                      }
                    }}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    }
                    iconPosition="left"
                  >
                    Investir para Acessar
                  </Button>
                )
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Investment Action Section - Only show for approved projects */}
      {project.status === 'approved' && isInvestorUser && (
        <Card className="mb-6 sm:mb-8">
          <div className="text-center">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className={`${designSystem.heading.h3} text-impacta-500 mb-2`}>
                Investir neste Projeto
              </h3>
              <p className={`${designSystem.heading.body} text-gray-600 max-w-2xl mx-auto`}>
                Faça parte da transformação social! Este projeto está aprovado e pronto para receber investimentos.
                Escolha o valor e método de pagamento que melhor se adequa a você.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center" role="group" aria-label="Ações de investimento">
              <Button
                onClick={() => navigate(`/projects/${project.id}/invest`)}
                variant="primary"
                size="large"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                iconPosition="left"
                className="px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 min-w-[200px]"
                aria-label="Investir agora neste projeto"
              >
                Investir Agora
              </Button>

              <Button
                onClick={() => navigate(`/projects/${project.id}/investments`)}
                variant="secondary"
                size="large"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                }
                iconPosition="left"
                className="px-8 py-4 text-lg font-semibold min-w-[200px]"
                aria-label="Ver investimentos deste projeto"
              >
                Ver Investimentos
              </Button>
            </div>

            <div className="mt-6 text-sm text-gray-500" aria-live="polite">
              <p className="font-medium mb-3">Por que investir neste projeto?</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-8 h-8 bg-impacta-500/10 rounded-full flex items-center justify-center" aria-hidden>
                    <svg className="w-4 h-4 text-impacta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-center">Projeto Aprovado</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-8 h-8 bg-impacta-500/10 rounded-full flex items-center justify-center" aria-hidden>
                    <svg className="w-4 h-4 text-impacta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-center">Impacto Social</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-8 h-8 bg-impacta-500/10 rounded-full flex items-center justify-center" aria-hidden>
                    <svg className="w-4 h-4 text-impacta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-center">Contribuição Direta</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Impact Score Section */}
      <Card className="mb-6 sm:mb-8">
        <h3 className={`${designSystem.heading.h3} mb-6`}>{messages.projectDetails.impactScore}</h3>
        <div className="space-y-4">
          <ImpactScoreBar
            score={impactScore}
            size="lg"
            showText={true}
            showLabel={false}
            showInfoIcon={true}
            className="mb-4"
            onInfoClick={() => setShowImpactInfo(true)}
          />
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-impacta-500">
              Pontuação Total: {Math.round(impactScore)}/100
            </span>
            <Badge
              variant={
                impactScore >= 81 ? 'success' :
                  impactScore >= 61 ? 'secondary' :
                    impactScore >= 31 ? 'warning' : 'error'
              }
              size="lg"
            >
              {getImpactScoreLabel(impactScore)}
            </Badge>
          </div>
          <p className={`${designSystem.heading.bodyDark}`}>
            {messages.projectDetails.impactScoreDescription}
          </p>
        </div>
      </Card>

      {/* Project Details Grid */}
      {detailedInfoLoaded && project ? (
        <div className={`${designSystem.responsive.gridTwoCol} mb-6 sm:mb-8`}>
          {/* Objectives */}
          <Card>
            <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.objectives}</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">{messages.projectDetails.generalObjective}</h4>
                <p className={designSystem.heading.body}>{project.generalObjective}</p>
              </div>
              {project.specificObjectives && project.specificObjectives.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">{messages.projectDetails.specificObjectives}</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {project.specificObjectives.map((objective, index) => (
                      <li key={index} className={designSystem.heading.body}>{objective}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>

          {/* Target Audience */}
          <Card>
            <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.targetAudience}</h3>
            <p className={designSystem.heading.body}>{project.targetAudienceProfile}</p>
          </Card>
        </div>
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="details" />
      )}

      {/* Full Description */}
      {detailedInfoLoaded && project ? (
        <Card className="mb-6 sm:mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.fullDescription}</h3>
          <div className={`${designSystem.heading.body} whitespace-pre-line leading-relaxed`}>
            {project.description}
          </div>
        </Card>
      ) : (
        loadingStates.detailed && (
          <Card className="mb-6 sm:mb-8">
            <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.fullDescription}</h3>
            <div className="space-y-3">
              {Array.from({ length: 8 }, (_, index) => (
                <div key={index} className={`h-4 bg-gray-200 rounded animate-shimmer ${index === 7 ? 'w-3/4' : 'w-full'}`} />
              ))}
            </div>
          </Card>
        )
      )}

      {/* Methodology */}
      {detailedInfoLoaded && project ? (
        <Card className="mb-6 sm:mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.methodology}</h3>
          <p className={`${designSystem.heading.body} leading-relaxed`}>
            {project.methodology}
          </p>
        </Card>
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="methodology" />
      )}

      {/* Milestones - Full width, placed above Documents */}
      {detailedInfoLoaded && project && project.milestones && project.milestones.length > 0 ? (
        <Card className="mb-6 sm:mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.timeline}</h3>
          <MilestoneTimeline milestones={project.milestones} className="-mx-4 px-4 sm:mx-0 sm:px-0" />
        </Card>
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="milestones" />
      )}

      {/* Documents - Only show if documents exist */}
      {detailedInfoLoaded && project && project.documents && project.documents.length > 0 ? (
        <DocumentCard
          documents={project.documents}
          projectOwnerId={project.beneficiaryCompanyId}
          className="mb-6 sm:mb-8"
        />
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="documents" />
      )}

      {/* Timeline and Indicators Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
        {/* Timeline with Milestones */}
        <Card>
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.timeline}</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="font-medium">{messages.projectDetails.startDate}:</span>
              <span>{formatDate(project.startDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">{messages.projectDetails.endDate}:</span>
              <span>{formatDate(project.endDate)}</span>
            </div>
            {project.timelineDescription && (
              <div>
                <h4 className="font-semibold mb-2">{messages.projectDetails.timelineDescription}</h4>
                <p className={designSystem.heading.body}>{project.timelineDescription}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Success Indicators */}
        <Card>
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.successIndicators}</h3>
          {project.successIndicators && project.successIndicators.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {project.successIndicators.map((indicator, index) => (
                <li key={index} className={designSystem.heading.body}>{indicator}</li>
              ))}
            </ul>
          ) : (
            <p className={`${designSystem.heading.body} text-secondary-500`}>{messages.projectDetails.indicatorsInDevelopment}</p>
          )}
        </Card>
      </div>

      {/* SDGs */}
      {detailedInfoLoaded && project ? (
        <Card className="mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.sustainableDevelopmentGoals}</h3>
          {project.sdgs && project.sdgs.length > 0 ? (
            <div>
              <div className={`${designSystem.responsive.flexWrap} mb-6`}>
                {project.sdgs.map((sdg) => (
                  <SDGBadge
                    key={sdg}
                    sdg={Number(sdg)}
                    variant="combined"
                    size="lg"
                    onClick={() => setSelectedSDG(Number(sdg))}
                  />
                ))}
              </div>
              <div className="pt-4 border-t border-primary-100">
                <p className="text-sm text-primary-600 mb-3">
                  Este projeto contribui para {project.sdgs.length} {project.sdgs.length === 1 ? 'Objetivo' : 'Objetivos'} de Desenvolvimento Sustentável:
                </p>
                <SDGShowcase
                  variant="compact"
                  selectedSdgs={project.sdgs.map(Number)}
                  selectable={true}
                  onSdgToggle={(sdg) => setSelectedSDG(sdg)}
                  className="max-w-none"
                />
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Badge variant="secondary" size="lg">
                {messages.projectDetails.sdgsInDevelopment}
              </Badge>
            </div>
          )}
        </Card>
      ) : (
        loadingStates.detailed && <ProjectDetailsSkeleton section="sdgs" />
      )}

      {/* Funding Information */}
      {project.hasOtherFundingSources && (
        <Card className="mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.otherFundingSources}</h3>
          <div className="space-y-3">
            {project.otherFundingDescription && (
              <p className={designSystem.heading.body}>{project.otherFundingDescription}</p>
            )}
            {project.otherFundingAmount && (
              <div className="flex justify-between items-center">
                <span className="font-medium">{messages.projectDetails.otherFundingAmount}:</span>
                <span className="text-lg font-bold text-primary-600">
                  {formatCurrency(project.otherFundingAmount)}
                </span>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Company Information */}
      {basicInfoLoaded && company ? (
        <Card className="mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.beneficiaryCompany}</h3>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-lg">{company.name}</h4>
              <p className={`${designSystem.heading.body} text-secondary-600`}>{messages.projectDetails.cnpj}: {company.cnpj}</p>
              {company.description && (
                <p className={`${designSystem.heading.body} mt-2`}>{company.description}</p>
              )}
            </div>
            <Link to={`/companies/beneficiary/${company.id}`}>
              <Button variant="secondary" size="small">
                {messages.projectDetails.viewCompanyProfile}
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        loadingStates.basic && <ProjectDetailsSkeleton section="company" />
      )}

      {/* Action Buttons */}
      <div></div>
      {/*<div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button size="large" className="flex-1 sm:flex-none">
          {messages.projectDetails.investInProject}
        </Button>
        <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
          {messages.projectDetails.share}
        </Button>
      </div>*/}

      {/* Project Management Actions - Only for admins and beneficiaries */}
      {canManageProject && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Gerenciamento do Projeto
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={`/projects/${project?.id}/tracking`}>
                <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Acompanhamento
                </Button>
              </Link>
              <Link to={`/projects/${project?.id}/investments`}>
                <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  Investimentos
                </Button>
              </Link>
              {canEditProject() && (
                <Link to={`/projects/${project?.id}/management`}>
                  <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
<svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                    Gerenciar Projeto
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}



      {/* SDG Information Modal */}
      <SDGInfoModal
        isOpen={selectedSDG !== null}
        sdg={selectedSDG}
        onClose={() => setSelectedSDG(null)}
        onSdgChange={(newSdg) => {
          setSelectedSDG(newSdg);
        }}
      />

      {/* Impact Score Info Modal */}
      <ImpactScoreInfoModal
        isOpen={showImpactInfo}
        onClose={() => setShowImpactInfo(false)}
      />

      {/* Project Report Modal */}
      {showReport && reportData && (
        <ProjectReport
          report={reportData}
          onClose={() => {
            setShowReport(false);
            setReportData(null);
          }}
        />
      )}

      {/* Image Viewer Modal */}
      <ImageViewer
        isOpen={selectedImage !== null}
        imageUrl={selectedImage?.url || ''}
        altText={selectedImage?.altText}
        onClose={() => setSelectedImage(null)}
      />
    </PageLayout>
  );
}; 