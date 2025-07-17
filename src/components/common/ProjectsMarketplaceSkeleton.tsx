import { Card } from '../ui/Card';
import { PageLayout } from '../ui/PageLayout';
import { designSystem } from '../../styles/components';
import { messages } from '../../i18n/messages';

interface ProjectsMarketplaceSkeletonProps {
  itemCount?: number;
}

export const ProjectsMarketplaceSkeleton = ({ itemCount = 6 }: ProjectsMarketplaceSkeletonProps) => {
  return (
    <PageLayout
      title={messages.marketplace.title}
      subtitle={messages.marketplace.subtitle}
    >
      {/* Navigation Header Skeleton */}
      <div className="flex items-center justify-between mb-6">
        <div className={`${designSystem.skeleton.button} w-24`} />
        <div className={`${designSystem.skeleton.button} w-32`} />
      </div>

      <div className="space-y-6">
        {/* Search and Filters Skeleton */}
        <Card className="space-y-4">
          <div className="flex gap-2">
            <div className={`${designSystem.skeleton.input} flex-1`} />
            <div className={`${designSystem.skeleton.button} w-12`} />
          </div>
          
          {/* Filter Accordion Skeleton */}
          <div className="space-y-3">
            <div className={`${designSystem.skeleton.text} w-32`} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`${designSystem.skeleton.button} h-8`} />
              ))}
            </div>
          </div>
        </Card>

        {/* Results Summary Skeleton */}
        <div className="flex items-center justify-between">
          <div className={`${designSystem.skeleton.text} w-48`} />
          <div className={`${designSystem.skeleton.button} w-32`} />
        </div>

        {/* Projects Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: itemCount }).map((_, index) => (
            <ProjectCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

const ProjectCardSkeleton = () => {
  return (
    <div className={`${designSystem.skeleton.projectCard} ${designSystem.microInteractions.cardHover}`}>
      {/* Project Image Skeleton */}
      <div className={`${designSystem.skeleton.imageWide} mb-4`} />
      
      {/* Project Header */}
      <div className={designSystem.skeleton.projectHeader}>
        <div className="flex-1 space-y-2">
          <div className={`${designSystem.skeleton.projectTitle} w-full`} />
          <div className={`${designSystem.skeleton.text} w-3/4`} />
        </div>
        <div className={`${designSystem.skeleton.projectBadge}`} />
      </div>

      {/* Project Description */}
      <div className={designSystem.skeleton.projectDescription}>
        <div className={`${designSystem.skeleton.cardLine} w-full`} />
        <div className={`${designSystem.skeleton.cardLineShort} w-4/5`} />
        <div className={`${designSystem.skeleton.cardLine} w-2/3`} />
      </div>

      {/* Project Metrics */}
      <div className={designSystem.skeleton.projectMetrics}>
        <div className="flex items-center space-x-2">
          <div className={`${designSystem.skeleton.circular} w-4 h-4`} />
          <div className={`${designSystem.skeleton.projectMetric}`} />
        </div>
        <div className="flex items-center space-x-2">
          <div className={`${designSystem.skeleton.circular} w-4 h-4`} />
          <div className={`${designSystem.skeleton.projectMetric}`} />
        </div>
        <div className="flex items-center space-x-2">
          <div className={`${designSystem.skeleton.circular} w-4 h-4`} />
          <div className={`${designSystem.skeleton.projectMetric}`} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between mt-6">
        <div className={`${designSystem.skeleton.button} w-24`} />
        <div className={`${designSystem.skeleton.button} w-20`} />
      </div>
    </div>
  );
}; 