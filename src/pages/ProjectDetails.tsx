import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsApi } from '../services/api';
import { projectApi } from '../services/projectApi';
import type { ProjectWithStats, VideoPlatform } from '../interfaces/Project';
import type { BeneficiaryCompany } from '../interfaces/Company';
import type { User } from '../interfaces/Auth';
import { PageLoader } from '../components/common/PageLoader';
import { PageLayout } from '../components/ui/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ImpactScoreBar } from '../components/ui/ImpactScoreBar';
import { ImpactScoreInfoModal } from '../components/modals/ImpactScoreInfoModal';
import { SDGBadge } from '../components/sdg/SDGBadge';
import { SDGShowcase } from '../components/sdg/SDGShowcase';
import { SDGInfoModal } from '../components/modals/SDGInfoModal';
import { ProjectImagePlaceholder } from '../components/projects/ProjectImagePlaceholder';
import { VideoCard } from '../components/projects/VideoCard';
import { DocumentCard } from '../components/projects/DocumentCard';
import { MilestoneTimeline } from '../components/projects/MilestoneTimeline';
import { ProjectReport } from '../components/projects/ProjectReport';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { calculateTemporaryImpactScore, getImpactScoreLabel } from '../utils/impactScore';
import { getImpactAreaLabel } from '../utils/labels';
import { tokenManager } from '../services/authApi';

export const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<ProjectWithStats | null>(null);
  const [company, setCompany] = useState<BeneficiaryCompany | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);
  const [showImpactInfo, setShowImpactInfo] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportData, setReportData] = useState<any>(null);
  const [showReport, setShowReport] = useState(false);


  // Calculate temporary impact score for testing
  const impactScore = project  ? calculateTemporaryImpactScore(project) : 0;

  useEffect(() => {
    const fetchProjectDetails = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const parsedId = parseInt(id);
        if (isNaN(parsedId) || parsedId <= 0) {
          setError('ID de projeto inválido');
          return;
        }

        const response = await projectsApi.getById(parsedId);

        if (response) {
          setProject(response.project);
          setCompany(response.company);
        } else {
          setError('Projeto não encontrado');
        }
      } catch (err: any) {
        console.error('Error fetching project details:', err);
        setError('Erro ao carregar detalhes do projeto');
      } finally {
        setLoading(false);
      }
    };

    // Check current user authentication
    const user = tokenManager.getUserData();
    setCurrentUser(user);

    fetchProjectDetails();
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

  const handleDownloadReport = async () => {
    if (!project) return;
    try {
      setReportLoading(true);
      const blob = await projectsApi.downloadReportPdf(project.id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relatorio-projeto-${project.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e: any) {
      console.error('Failed to download report PDF:', e);
      setReportError('Não foi possível gerar o relatório. Verifique se você possui investimento aprovado neste projeto.');
    } finally {
      setReportLoading(false);
    }
  };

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

  // Handle edit button click
  const handleEditProject = () => {
    if (project && canEditProject()) {
      navigate(`/projects/${project.id}/edit`);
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
    return (
      <PageLayout
        title={messages.projectDetails.aboutProject}
      >
        <div className="text-center py-12">
          <p className={designSystem.heading.h3}>{error || messages.projectDetails.projectNotFound}</p>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden mb-8">
        <ProjectImagePlaceholder
          src={project.imageUrl || project.primaryImageUrl}
          alt={project.name}
          projectName={project.name}
          size="lg"
          variant="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 to-transparent">
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className={designSystem.badge.primary}>
                {formatImpactArea(project.primaryImpactArea)}
              </span>
              <span className={getProjectStatusStyle(project.status)}>
                {getStatusText(project.status)}
              </span>
              {/* Editable Status Indicators */}
              {project.status === 'draft' && canEditProject() && (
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
            <h1 className={`${designSystem.responsive.textTitle} text-white mb-2`}>{project.name}</h1>
            <p className="text-white/90 text-lg">{project.projectCity}, {project.projectState}</p>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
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
          {project.executiveSummary}
        </p>
        {canEditProject() && project.status === 'draft' && (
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
              Editar Projeto
            </Button>
          </div>
        )}
      </Card>

      {/* Project Images Gallery - Only show if images exist */}
      {project.images && project.images.length > 1 && (
        <Card className="mb-6 sm:mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>Galeria de Imagens</h3>
          <div className={designSystem.responsive.gridGallery}>
            {project.images
              .filter(image => !image.isPrimary) // Don't show primary image again
              .map((image, index) => (
                <div key={image.id} className="aspect-video bg-gray-100 rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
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
      )}

      {/* Video Card - Only show if video exists */}
      {project.promotionalVideoUrl && project.promotionalVideoPlatform && project.promotionalVideoEmbedId && (
        <VideoCard
          videoUrl={project.promotionalVideoUrl}
          platform={project.promotionalVideoPlatform as VideoPlatform}
          embedId={project.promotionalVideoEmbedId}
          description={project.promotionalVideoDescription}
          className="mb-6 sm:mb-8"
        />
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 border-2 border-divino-500/10 shadow-sm">
          <p className="text-sm text-divino-500/80 font-medium mb-1">{messages.projectDetails.investmentTarget}</p>
          <p className="text-2xl font-bold text-divino-500">
            {formatCurrency(project.totalAmountRequested)}
          </p>
        </div>

        {project.estimatedBeneficiaries && (
          <div className="bg-white rounded-xl p-4 border-2 border-divino-500/10 shadow-sm">
            <p className="text-sm text-divino-500/80 font-medium mb-1">{messages.projectDetails.estimatedBeneficiaries}</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatNumber(project.estimatedBeneficiaries)}
            </p>
          </div>
        )}

        {project.durationMonths && (
          <div className="bg-white rounded-xl p-4 border-2 border-divino-500/10 shadow-sm">
            <p className="text-sm text-divino-500/80 font-medium mb-1">{messages.projectDetails.duration}</p>
            <p className="text-2xl font-bold text-blue-600">
              {project.durationMonths} {messages.projectDetails.months}
            </p>
          </div>
        )}

        <div className="bg-white rounded-xl p-4 border-2 border-divino-500/10 shadow-sm">
          <p className="text-sm text-divino-500/80 font-medium mb-1">{messages.projectDetails.disbursementMethod}</p>
          <p className="text-2xl font-bold text-blue-600">
            {formatDisbursementMethod(project.preferredDisbursementMethod)}
          </p>
        </div>
      </div>

      {/* Report Download - Investor companies and admins */}
      {currentUser && (currentUser.role === 'investor_company' || currentUser.role === 'admin' || currentUser.role === 'super_admin') && (
        <Card className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className={designSystem.heading.h3}>Relatório do Projeto</h3>
              <p className={`${designSystem.heading.body} text-gray-600`}>Baixe o PDF com análise narrativa por ODS (sem pontuações).</p>
            </div>
            <div className="flex items-center gap-3">
              {reportError && (
                <span className="text-sm text-red-600 mr-2">{reportError}</span>
              )}
              <Button
                variant="primary"
                size="small"
                loading={reportLoading}
                onClick={handleDownloadReport}
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
                  </svg>
                }
                iconPosition="left"
              >
                Baixar PDF
              </Button>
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
              <h3 className={`${designSystem.heading.h3} text-divino-500 mb-2`}>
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
                  <div className="w-8 h-8 bg-divino-500/10 rounded-full flex items-center justify-center" aria-hidden>
                    <svg className="w-4 h-4 text-divino-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-center">Projeto Aprovado</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-8 h-8 bg-divino-500/10 rounded-full flex items-center justify-center" aria-hidden>
                    <svg className="w-4 h-4 text-divino-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-center">Impacto Social</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-8 h-8 bg-divino-500/10 rounded-full flex items-center justify-center" aria-hidden>
                    <svg className="w-4 h-4 text-divino-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            <span className="text-lg font-semibold text-divino-500">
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

      {/* Full Description */}
      <Card className="mb-6 sm:mb-8">
        <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.fullDescription}</h3>
        <div className={`${designSystem.heading.body} whitespace-pre-line leading-relaxed`}>
          {project.description}
        </div>
      </Card>

      {/* Methodology */}
      <Card className="mb-6 sm:mb-8">
        <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.methodology}</h3>
        <p className={`${designSystem.heading.body} leading-relaxed`}>
          {project.methodology}
        </p>
      </Card>

      {/* Milestones - Full width, placed above Documents */}
      {project.milestones && project.milestones.length > 0 && (
        <Card className="mb-6 sm:mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.timeline}</h3>
          <MilestoneTimeline milestones={project.milestones} className="-mx-4 px-4 sm:mx-0 sm:px-0" />
        </Card>
      )}

      {/* Documents - Only show if documents exist */}
      {project.documents && project.documents.length > 0 && (
        <DocumentCard
          documents={project.documents}
          projectOwnerId={project.beneficiaryCompanyId}
          className="mb-6 sm:mb-8"
        />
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
      {company && (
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
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Acompanhamento
                </Button>
              </Link>
              <Link to={`/projects/${project?.id}/investments`}>
                <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  Investimentos
                </Button>
              </Link>
              {canEditProject() && (
                <Link to={`/projects/${project?.id}/edit`}>
                  <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Editar Projeto
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}

      {/* Admin Report Generation Button - Only for admins when project is completed */}
      {currentUser &&
        (currentUser.role === 'admin' || currentUser.role === 'super_admin') &&
        project.status === 'completed' && (
          <Card className="mt-8 border-2 border-divino-500/20 bg-gradient-to-r from-divino-500/5 to-divino-cyan/5">
            <div className="text-center">
              <div className="mb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-divino-500/10 rounded-full mb-4">
                  <svg className="w-8 h-8 text-divino-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className={`${designSystem.heading.h3} text-divino-500 mb-2`}>
                  Relatório Completo do Projeto
                </h3>
                <p className={`${designSystem.heading.body} text-gray-600 max-w-2xl mx-auto`}>
                  Gere um relatório detalhado com todas as informações do projeto, métricas de impacto,
                  investimentos realizados e resultados alcançados.
                </p>
              </div>

              {/* Enhanced Report Generation Button */}
              <div className="flex justify-center">
                <Button
                  onClick={async () => {
                    try {
                      setReportLoading(true);
                      setReportError(null);
                      const report = await projectApi.generateReport(project.id);
                      console.log('Report generated successfully:', report);
                      setReportData(report.report);
                      setShowReport(true);
                    } catch (error: any) {
                      console.error('Error generating report:', error);
                      setReportError(error.response?.data?.message || error.message || 'Erro ao gerar relatório');
                      alert(`Erro ao gerar relatório: ${error.response?.data?.message || error.message || 'Erro desconhecido'}`);
                    } finally {
                      setReportLoading(false);
                    }
                  }}
                  variant="primary"
                  size="large"
                  disabled={reportLoading}
                  loading={reportLoading}
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  iconPosition="left"
                  className="px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed min-w-[280px]"
                >
                  {reportLoading ? 'Gerando Relatório...' : 'Gerar Relatório Completo'}
                </Button>
              </div>

              <div className="mt-6 text-sm text-gray-500">
                <p className="font-medium mb-3">Este relatório incluirá:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-divino-500 rounded-full"></div>
                    <span>Dados completos do projeto</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-divino-500 rounded-full"></div>
                    <span>Métricas de impacto e resultados</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-divino-500 rounded-full"></div>
                    <span>Análise de investimentos realizados</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-divino-500 rounded-full"></div>
                    <span>Avaliação de cumprimento das metas</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-divino-cyan rounded-full"></div>
                    <span>Análise IA de impacto em SDGs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-divino-cyan rounded-full"></div>
                    <span>Recomendações para o futuro</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-400">
                  O relatório será aberto em uma nova janela onde você pode visualizar, imprimir ou salvar como PDF.
                </p>
              </div>

              {/* Report Generation Error */}
              {reportError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-red-800">Erro ao gerar relatório</span>
                  </div>
                  <p className="text-sm text-red-700 mt-1">{reportError}</p>
                </div>
              )}
            </div>
          </Card>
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
    </PageLayout>
  );
}; 