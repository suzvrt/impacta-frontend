import React from 'react';
import { Card } from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';
import { designSystem } from '../../styles/components';

interface ProjectDetailsSkeletonProps {
  section?: 'hero' | 'summary' | 'metrics' | 'gallery' | 'video' | 'details' | 'methodology' | 'milestones' | 'documents' | 'sdgs' | 'company' | 'all';
  className?: string;
}

export const ProjectDetailsSkeleton: React.FC<ProjectDetailsSkeletonProps> = ({ 
  section = 'all', 
  className = '' 
}) => {
  const renderHeroSkeleton = () => (
    <div className={`relative rounded-xl overflow-hidden mb-8 ${className}`}>
      <Skeleton 
        variant="rectangular" 
        size="custom" 
        height="400px" 
        width="100%" 
        className="rounded-xl"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 to-transparent">
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Skeleton variant="rounded" size="sm" className="px-3 py-1" />
            <Skeleton variant="rounded" size="sm" className="px-3 py-1" />
          </div>
          <Skeleton variant="text" size="xl" className="mb-2 text-white" />
          <Skeleton variant="text" size="lg" className="text-white/90" />
        </div>
      </div>
    </div>
  );

  const renderSummarySkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <Skeleton variant="text" size="lg" className="font-semibold" />
        <Skeleton variant="rectangular" size="custom" width="80px" height="32px" className="rounded-lg" />
      </div>
      <div className="space-y-3">
        <Skeleton variant="text" lines={4} />
      </div>
    </Card>
  );

  const renderMetricsSkeleton = () => (
    <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8 ${className}`}>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="bg-white rounded-xl p-4 border-2 border-impacta-500/10 shadow-sm">
          <Skeleton variant="text" size="sm" className="mb-1" />
          <Skeleton variant="text" size="lg" className="font-bold" />
        </div>
      ))}
    </div>
  );

  const renderGallerySkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <div className={designSystem.responsive.gridGallery}>
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton 
            key={index}
            variant="rectangular" 
            size="custom" 
            className="aspect-video rounded-lg"
          />
        ))}
      </div>
    </Card>
  );

  const renderVideoSkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <Skeleton 
        variant="rectangular" 
        size="custom" 
        height="400px" 
        className="rounded-lg"
      />
      <div className="mt-4">
        <Skeleton variant="text" lines={2} />
      </div>
    </Card>
  );

  const renderDetailsSkeleton = () => (
    <div className={`${designSystem.responsive.gridTwoCol} mb-6 sm:mb-8 ${className}`}>
      <Card>
        <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
        <div className="space-y-4">
          <div>
            <Skeleton variant="text" size="md" className="mb-2 font-medium" />
            <Skeleton variant="text" lines={3} />
          </div>
          <div>
            <Skeleton variant="text" size="md" className="mb-2 font-medium" />
            <div className="space-y-1">
              {Array.from({ length: 3 }, (_, index) => (
                <Skeleton key={index} variant="text" size="md" />
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
        <Skeleton variant="text" lines={4} />
      </Card>
    </div>
  );

  const renderMethodologySkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <Skeleton variant="text" lines={6} />
    </Card>
  );

  const renderMilestonesSkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <div className="space-y-6">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex items-start gap-4">
            <Skeleton variant="circular" size="custom" width="12px" height="12px" />
            <div className="flex-1">
              <Skeleton variant="text" size="md" className="mb-2 font-medium" />
              <Skeleton variant="text" lines={2} />
              <Skeleton variant="text" size="sm" className="mt-2 text-gray-500" />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderDocumentsSkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <div className="space-y-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
            <Skeleton variant="rectangular" size="custom" width="40px" height="40px" className="rounded-lg" />
            <div className="flex-1">
              <Skeleton variant="text" size="md" className="mb-1" />
              <Skeleton variant="text" size="sm" />
            </div>
            <Skeleton variant="rectangular" size="custom" width="80px" height="32px" className="rounded-lg" />
          </div>
        ))}
      </div>
    </Card>
  );

  const renderSDGsSkeleton = () => (
    <Card className={`mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton 
              key={index}
              variant="rectangular" 
              size="custom" 
              width="80px" 
              height="80px" 
              className="rounded-lg"
            />
          ))}
        </div>
        <div className="pt-4 border-t border-primary-100">
          <Skeleton variant="text" size="sm" className="mb-3" />
          <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {Array.from({ length: 17 }, (_, index) => (
              <Skeleton 
                key={index}
                variant="rectangular" 
                size="custom" 
                className="aspect-square rounded-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );

  const renderCompanySkeleton = () => (
    <Card className={`mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Skeleton variant="text" size="lg" className="mb-2 font-semibold" />
          <Skeleton variant="text" size="md" className="mb-2" />
          <Skeleton variant="text" lines={2} />
        </div>
        <Skeleton variant="rectangular" size="custom" width="120px" height="36px" className="rounded-lg" />
      </div>
    </Card>
  );

  const renderImpactScoreSkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <Skeleton variant="text" size="lg" className="mb-6 font-semibold" />
      <div className="space-y-4">
        <div className="w-full bg-gray-200 rounded-full h-4">
          <Skeleton variant="rectangular" size="custom" width="65%" height="16px" className="rounded-full" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton variant="text" size="lg" />
          <Skeleton variant="rectangular" size="custom" width="100px" height="32px" className="rounded-full" />
        </div>
        <Skeleton variant="text" lines={2} />
      </div>
    </Card>
  );

  const renderReportSkeleton = () => (
    <Card className={`mb-6 sm:mb-8 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Skeleton variant="rectangular" size="custom" width="40px" height="40px" className="rounded-lg" />
            <Skeleton variant="text" size="lg" className="font-semibold" />
          </div>
          <div className="space-y-2">
            <Skeleton variant="text" lines={2} />
            <div className="flex items-center gap-4 text-sm">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="flex items-center gap-1">
                  <Skeleton variant="circular" size="custom" width="16px" height="16px" />
                  <Skeleton variant="text" size="sm" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <Skeleton variant="rectangular" size="custom" width="140px" height="36px" className="rounded-lg" />
      </div>
    </Card>
  );

  const renderAllSkeletons = () => (
    <>
      {renderHeroSkeleton()}
      {renderSummarySkeleton()}
      {renderMetricsSkeleton()}
      {renderReportSkeleton()}
      {renderImpactScoreSkeleton()}
      {renderDetailsSkeleton()}
      <Card className="mb-6 sm:mb-8">
        <Skeleton variant="text" size="lg" className="mb-4 font-semibold" />
        <Skeleton variant="text" lines={8} />
      </Card>
      {renderMethodologySkeleton()}
      {renderMilestonesSkeleton()}
      {renderSDGsSkeleton()}
      {renderCompanySkeleton()}
    </>
  );

  switch (section) {
    case 'hero':
      return renderHeroSkeleton();
    case 'summary':
      return renderSummarySkeleton();
    case 'metrics':
      return renderMetricsSkeleton();
    case 'gallery':
      return renderGallerySkeleton();
    case 'video':
      return renderVideoSkeleton();
    case 'details':
      return renderDetailsSkeleton();
    case 'methodology':
      return renderMethodologySkeleton();
    case 'milestones':
      return renderMilestonesSkeleton();
    case 'documents':
      return renderDocumentsSkeleton();
    case 'sdgs':
      return renderSDGsSkeleton();
    case 'company':
      return renderCompanySkeleton();
    case 'all':
    default:
      return renderAllSkeletons();
  }
};
