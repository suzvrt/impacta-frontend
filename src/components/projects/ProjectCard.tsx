import { Link } from 'react-router-dom';
import { useState } from 'react';
import type { ProjectWithLegacy } from '../../interfaces/Project';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Progress } from '../ui/Progress';
import { ImpactScoreBar } from '../ui/ImpactScoreBar';
import { ImpactScoreInfoModal } from '../modals/ImpactScoreInfoModal';
import { SDGBadge } from '../sdg/SDGBadge';
import { ProjectImagePlaceholder } from './ProjectImagePlaceholder';
import { messages } from '../../i18n/messages';
import { designSystem } from '../../styles/components';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import { getImpactAreaLabel } from '../../utils/labels';

interface ProjectCardProps {
  project: ProjectWithLegacy;
  onClick?: () => void;
  showSupportButton?: boolean;
  isSelected?: boolean;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const [showImpactInfo, setShowImpactInfo] = useState(false);
  
  // Prefer backend impactScore if present; show placeholder if unavailable
  const hasValidImpactScore = typeof project.impactScore === 'number' && project.impactScore > 0;
  const impactScore = hasValidImpactScore
    ? project.impactScore
    : null; // Don't calculate with incomplete data
  
  // Helper function to format impact area for display
  const formatImpactArea = (area: string) => {
    return getImpactAreaLabel(area);
  };

  // Helper function to get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-success-600';
      case 'draft': return 'text-secondary-600';
      case 'submitted': return 'text-accent-600';
      case 'under_review': return 'text-warning-600';
      case 'approved': return 'text-success-600';
      case 'completed': return 'text-success-700';
      case 'cancelled': return 'text-error-600';
      case 'suspended': return 'text-warning-600';
      default: return 'text-secondary-600';
    }
  };

  const getStatusText = (status: string) => {
    return messages.projectDetails.status[status as keyof typeof messages.projectDetails.status] || 
           status.replace(/_/g, ' ').toUpperCase();
  };

  const handleInfoClick = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setShowImpactInfo(true);
  };

  return (
    <>
      <Card interactive className="overflow-hidden border border-primary-100">
        <Link to={`/projects/${project.id}`} className="block">
          <div className="relative -m-6 mb-6">
            <ProjectImagePlaceholder
              src={project.imageUrl}
              alt={project.name}
              projectName={project.name}
              size="md"
              variant="card"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg line-clamp-2">{project.name}</h3>
                <p className="text-white/80 text-sm mt-1">
                  {project.projectCity}, {project.projectState}
                </p>
              </div>
            </div>
          </div>
          
          {/* Executive Summary */}
          <p className={`${designSystem.heading.body} text-sm mb-3 line-clamp-2`}>
            {project.executiveSummary}
          </p>
          
          {/* Status and Impact Area */}
          <div className="flex items-center justify-between mb-4">
            <Badge variant="secondary" size="sm">
              {formatImpactArea(project.primaryImpactArea)}
            </Badge>
            <span className={`text-xs font-medium ${getStatusColor(project.status)}`}>
              {getStatusText(project.status)}
            </span>
          </div>
          
          {/* Budget Information */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className={designSystem.heading.caption}>{messages.projectDetails.investmentTarget}</p>
              <p className={`font-semibold ${designSystem.heading.h4}`}>
                {formatCurrency(project.totalAmountRequested)}
              </p>
            </div>
            <div className="flex-1 max-w-32 ml-4">
              <Progress 
                value={project.progress || 0} 
                size="md"
                label={messages.projectDetails.progress}
                showText={true}
              />
            </div>
          </div>
        </Link>
        
        {/* Impact Score - Outside Link to prevent navigation conflicts */}
        <div className="mb-4">
          {impactScore !== null ? (
            <ImpactScoreBar 
              score={impactScore}
              size="md"
              showText={true}
              showLabel={true}
              showInfoIcon={true}
              label={messages.projectDetails.impactScoreLabel}
              onInfoClick={handleInfoClick}
            />
          ) : (
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-gray-300 rounded-full animate-pulse" />
                <span className="text-sm text-gray-600 font-medium">
                  {messages.projectDetails.impactScoreLabel}
                </span>
              </div>
              <span className="text-xs text-gray-500 italic">
                Ver detalhes
              </span>
            </div>
          )}
        </div>
        
        <Link to={`/projects/${project.id}`} className="block">
          {/* Beneficiaries */}
          {project.estimatedBeneficiaries && (
            <div className="mb-4">
              <p className={designSystem.heading.caption}>{messages.projectDetails.estimatedBeneficiaries}</p>
              <p className={`font-semibold ${designSystem.heading.h4}`}>
                {formatNumber(project.estimatedBeneficiaries)} {messages.projectDetails.people}
              </p>
            </div>
          )}
          
          {/* SDGs */}
          <div className="flex flex-wrap gap-2">
            {project.sdgs && project.sdgs.length > 0 ? (
              project.sdgs.slice(0, 3).map((sdg) => (
                <SDGBadge key={sdg} sdg={Number(sdg)} variant="combined" size="sm" />
              ))
            ) : (
              <Badge variant="secondary" size="sm">
                {messages.projectDetails.sdgsInDevelopment}
              </Badge>
            )}
            {project.sdgs && project.sdgs.length > 3 && (
              <Badge variant="secondary" size="sm">
                +{project.sdgs.length - 3} mais
              </Badge>
            )}
          </div>
        </Link>
      </Card>

      {/* Impact Score Info Modal */}
      <ImpactScoreInfoModal 
        isOpen={showImpactInfo}
        onClose={() => setShowImpactInfo(false)}
      />
    </>
  );
};
