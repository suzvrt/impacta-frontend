import { Card } from '../ui/Card';
import { DashboardPageLayout } from '../layout';
import { designSystem } from '../../styles/components';
import { messages } from '../../i18n/messages';

interface ProjectsMarketplaceSkeletonProps {
  itemCount?: number;
}

export const ProjectsMarketplaceSkeleton = ({ itemCount = 6 }: ProjectsMarketplaceSkeletonProps) => {
  return (
    <DashboardPageLayout
      title={messages.marketplace.title}
      subtitle={messages.marketplace.subtitle}
      showBackButton={false}
    >
      <div className="space-y-6">
        {/* Search, Sort and Filters Section */}
        <Card className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Bar */}
            <div className={`${designSystem.skeleton.input} flex-1 h-12`} />
            
            {/* Sort Select */}
            <div className={`${designSystem.skeleton.button} w-full sm:w-48 h-12`} />
            
            {/* Filter Toggle Button (Mobile) */}
            <div className={`${designSystem.skeleton.button} w-full sm:w-32 h-12`} />
          </div>
          
          {/* Filter Accordion Skeleton */}
          <div className="space-y-4 pt-4 border-t border-gray-200">
            {/* Collapse/Expand Button */}
            <div className="flex items-center justify-between">
              <div className={`${designSystem.skeleton.text} w-40 h-5`} />
              <div className={`${designSystem.skeleton.button} w-24 h-8`} />
            </div>
            
            {/* Filter Groups */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Category Filter */}
              <div className="space-y-2">
                <div className={`${designSystem.skeleton.text} w-24 h-4`} />
                <div className={`${designSystem.skeleton.button} w-full h-10`} />
              </div>
              
              {/* SDG Filter */}
              <div className="space-y-2">
                <div className={`${designSystem.skeleton.text} w-20 h-4`} />
                <div className={`${designSystem.skeleton.button} w-full h-10`} />
              </div>
              
              {/* Location Filter */}
              <div className="space-y-2">
                <div className={`${designSystem.skeleton.text} w-32 h-4`} />
                <div className="flex gap-2">
                  <div className={`${designSystem.skeleton.button} flex-1 h-10`} />
                  <div className={`${designSystem.skeleton.button} flex-1 h-10`} />
                </div>
              </div>
            </div>

            {/* Value Range Filter */}
            <div className="space-y-2">
              <div className={`${designSystem.skeleton.text} w-36 h-4`} />
              <div className="flex gap-3 items-center">
                <div className={`${designSystem.skeleton.input} flex-1 h-10`} />
                <div className={`${designSystem.skeleton.text} w-8 h-4`} />
                <div className={`${designSystem.skeleton.input} flex-1 h-10`} />
              </div>
            </div>

            {/* Active Filters / Clear Button */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className={`${designSystem.skeleton.text} w-32 h-4`} />
              <div className={`${designSystem.skeleton.button} w-28 h-8`} />
            </div>
          </div>
        </Card>

        {/* Results Summary and View Toggle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className={`${designSystem.skeleton.text} w-56 h-6`} />
          <div className="flex gap-2">
            <div className={`${designSystem.skeleton.button} w-24 h-9`} />
            <div className={`${designSystem.skeleton.button} w-24 h-9`} />
          </div>
        </div>

        {/* Projects Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: itemCount }).map((_, index) => (
            <ProjectCardSkeleton key={index} />
          ))}
        </div>

        {/* Pagination Skeleton */}
        <div className="flex justify-center items-center gap-2 pt-4">
          <div className={`${designSystem.skeleton.button} w-24 h-10`} />
          <div className={`${designSystem.skeleton.button} w-10 h-10`} />
          <div className={`${designSystem.skeleton.button} w-10 h-10`} />
          <div className={`${designSystem.skeleton.button} w-10 h-10`} />
          <div className={`${designSystem.skeleton.button} w-24 h-10`} />
        </div>
      </div>
    </DashboardPageLayout>
  );
};

const ProjectCardSkeleton = () => {
  return (
    <Card className={`${designSystem.microInteractions.cardHover} p-0 overflow-hidden`}>
      {/* Project Image Skeleton */}
      <div className={`${designSystem.skeleton.imageWide} h-48`} />
      
      {/* Project Content */}
      <div className="p-6">
        {/* Project Header with badges */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex flex-wrap gap-2">
            <div className={`${designSystem.skeleton.rectangular} w-20 h-6 rounded-full`} />
            <div className={`${designSystem.skeleton.rectangular} w-16 h-6 rounded-full`} />
          </div>
        </div>

        {/* Project Title */}
        <div className={`${designSystem.skeleton.text} h-6 w-full mb-2`} />
        <div className={`${designSystem.skeleton.text} h-4 w-2/3 mb-4`} />

        {/* Project Description */}
        <div className="space-y-2 mb-4">
          <div className={`${designSystem.skeleton.text} h-4 w-full`} />
          <div className={`${designSystem.skeleton.text} h-4 w-full`} />
          <div className={`${designSystem.skeleton.text} h-4 w-4/5`} />
        </div>

        {/* Project Metrics */}
        <div className="space-y-3 mb-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className={`${designSystem.skeleton.text} h-4 w-24`} />
            <div className={`${designSystem.skeleton.text} h-5 w-32 font-semibold`} />
          </div>
          <div className="flex items-center justify-between">
            <div className={`${designSystem.skeleton.text} h-4 w-28`} />
            <div className={`${designSystem.skeleton.text} h-4 w-20`} />
          </div>
          <div className="flex items-center justify-between">
            <div className={`${designSystem.skeleton.text} h-4 w-20`} />
            <div className={`${designSystem.skeleton.text} h-4 w-24`} />
          </div>
        </div>

        {/* Impact Score Bar */}
        <div className="mb-4">
          <div className={`${designSystem.skeleton.rectangular} h-2 w-full rounded-full mb-2`} />
          <div className="flex justify-between items-center">
            <div className={`${designSystem.skeleton.text} h-3 w-24`} />
            <div className={`${designSystem.skeleton.rectangular} h-5 w-16 rounded-full`} />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          <div className={`${designSystem.skeleton.button} flex-1 h-10`} />
          <div className={`${designSystem.skeleton.button} w-10 h-10 rounded-lg`} />
        </div>
      </div>
    </Card>
  );
}; 