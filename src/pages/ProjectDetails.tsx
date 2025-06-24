import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsApi } from '../services/api';
import type { ProjectWithStats, VideoPlatform } from '../interfaces/Project';
import type { BeneficiaryCompany } from '../interfaces/Company';
import type { User } from '../interfaces/Auth';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Layout } from "../components/layout/Layout";
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/ui/PageLayout';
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
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { calculateTemporaryImpactScore, getImpactScoreLabel } from '../utils/impactScore';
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

  // Calculate temporary impact score for testing
  const impactScore = project ? calculateTemporaryImpactScore(project) : 0;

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
    return messages.projectDetails.impactAreas[area as keyof typeof messages.projectDetails.impactAreas] ||
           area.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatDisbursementMethod = (method: string) => {
    return messages.projectDetails.disbursementMethods[method as keyof typeof messages.projectDetails.disbursementMethods] ||
           method.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border border-green-200';
      case 'draft': return 'bg-gray-200 text-gray-800 border border-gray-300';
      case 'submitted': return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'under_review': return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'approved': return 'bg-green-100 text-green-800 border border-green-200';
      case 'completed': return 'bg-green-100 text-green-800 border border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border border-red-200';
      case 'suspended': return 'bg-amber-100 text-amber-800 border border-amber-200';
      default: return 'bg-gray-200 text-gray-800 border border-gray-300';
    }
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
      <Layout>
        <div className={designSystem.loading}>
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (error || !project) {
    return (
      <Layout>
        <PageLayout
          title={messages.projectDetails.aboutProject}
        >
          <div className="text-center py-12">
            <p className={designSystem.heading.h3}>{error || messages.projectDetails.projectNotFound}</p>
          </div>
        </PageLayout>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageLayout
        title={project.name}
      >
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
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-navy border border-white/40 shadow-sm">
                  {formatImpactArea(project.primaryImpactArea)}
                </span>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                  {getStatusText(project.status)}
                </span>
                {/* Editable Status Indicators */}
                {project.status === 'draft' && canEditProject() && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
                    Rascunho - Editável
                  </span>
                )}
                {isNonDraftEditable() && canEditProject() && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 border border-orange-200">
                    Editável (volta para análise)
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.name}</h1>
              <p className="text-white/90 text-lg">{project.projectCity}, {project.projectState}</p>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <Card className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <h2 className={designSystem.heading.h2}>{messages.projectDetails.executiveSummary}</h2>
            {canEditProject() && (
              <Button
                onClick={handleEditProject}
                variant="secondary"
                size="small"
                className="flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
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
          <Card className="mb-8">
            <h3 className={`${designSystem.heading.h3} mb-4`}>Galeria de Imagens</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
            className="mb-8"
          />
        )}

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-4 border-2 border-navy/10 shadow-sm">
            <p className="text-sm text-navy/80 font-medium mb-1">{messages.projectDetails.investmentTarget}</p>
            <p className="text-2xl font-bold text-navy">
              {formatCurrency(project.totalAmountRequested)}
            </p>
          </div>
          
          {project.estimatedBeneficiaries && (
            <div className="bg-white rounded-xl p-4 border-2 border-navy/10 shadow-sm">
              <p className="text-sm text-navy/80 font-medium mb-1">{messages.projectDetails.estimatedBeneficiaries}</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatNumber(project.estimatedBeneficiaries)}
              </p>
            </div>
          )}
          
          {project.durationMonths && (
            <div className="bg-white rounded-xl p-4 border-2 border-navy/10 shadow-sm">
              <p className="text-sm text-navy/80 font-medium mb-1">{messages.projectDetails.duration}</p>
              <p className="text-2xl font-bold text-blue-600">
                {project.durationMonths} {messages.projectDetails.months}
              </p>
            </div>
          )}
          
          <div className="bg-white rounded-xl p-4 border-2 border-navy/10 shadow-sm">
            <p className="text-sm text-navy/80 font-medium mb-1">{messages.projectDetails.disbursementMethod}</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatDisbursementMethod(project.preferredDisbursementMethod)}
            </p>
          </div>
        </div>

        {/* Impact Score Section */}
        <Card className="mb-8">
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
              <span className="text-lg font-semibold text-navy-700">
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
            <p className={`${designSystem.heading.body} text-navy-600`}>
              {messages.projectDetails.impactScoreDescription}
            </p>
          </div>
        </Card>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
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
        <Card className="mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.fullDescription}</h3>
          <div className={`${designSystem.heading.body} whitespace-pre-line leading-relaxed`}>
            {project.description}
          </div>
        </Card>

        {/* Methodology */}
        <Card className="mb-8">
          <h3 className={`${designSystem.heading.h3} mb-4`}>{messages.projectDetails.methodology}</h3>
          <p className={`${designSystem.heading.body} leading-relaxed`}>
            {project.methodology}
          </p>
        </Card>

        {/* Documents - Only show if documents exist */}
        {project.documents && project.documents.length > 0 && (
          <DocumentCard 
            documents={project.documents}
            projectOwnerId={project.beneficiaryCompanyId}
            className="mb-8"
          />
        )}

        {/* Timeline and Indicators Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Timeline */}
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
              <div className="flex flex-wrap gap-3 mb-6">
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
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="large" className="flex-1 sm:flex-none">
            {messages.projectDetails.investInProject}
          </Button>
          <Button variant="secondary" size="large" className="flex-1 sm:flex-none">
            {messages.projectDetails.share}
          </Button>
        </div>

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
      </PageLayout>
    </Layout>
  );
}; 