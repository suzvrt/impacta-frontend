import React from 'react';
import { designSystem } from '../../styles/components';

interface SkeletonCardProps {
  /**
   * The variant/layout of the skeleton card
   */
  variant?: 'default' | 'project' | 'metric' | 'list' | 'profile' | 'modal' | 'table';
  
  /**
   * Number of lines for content
   */
  lines?: number;
  
  /**
   * Whether to show avatar
   */
  showAvatar?: boolean;
  
  /**
   * Whether to show badges
   */
  showBadges?: boolean;
  
  /**
   * Whether to show actions
   */
  showActions?: boolean;
  
  /**
   * Whether to show image
   */
  showImage?: boolean;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({
  variant = 'default',
  lines = 3,
  showAvatar = false,
  showBadges = false,
  showActions = false,
  showImage = false,
  className = '',
}) => {
  const renderDefaultCard = () => (
    <div className={`${designSystem.skeleton.card} ${className}`}>
      <div className={designSystem.skeleton.cardHeader}>
        {showAvatar && (
          <div className={designSystem.skeleton.avatar} />
        )}
        <div className="flex-1 space-y-2">
          <div className={designSystem.skeleton.cardTitle} />
          <div className={designSystem.skeleton.cardSubtitle} />
        </div>
        {showBadges && (
          <div className={designSystem.skeleton.projectBadge} />
        )}
      </div>
      
      {showImage && (
        <div className={`${designSystem.skeleton.imageWide} mb-4`} />
      )}
      
      <div className={designSystem.skeleton.cardContent}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={`${designSystem.skeleton.cardLine} ${
              index === lines - 1 ? 'w-3/4' : 'w-full'
            }`}
          />
        ))}
      </div>
      
      {showActions && (
        <div className="flex items-center space-x-3 mt-4">
          <div className={designSystem.skeleton.button} />
          <div className={designSystem.skeleton.button} />
        </div>
      )}
    </div>
  );

  const renderProjectCard = () => (
    <div className={`${designSystem.skeleton.projectCard} ${className}`}>
      <div className={designSystem.skeleton.projectHeader}>
        <div className={designSystem.skeleton.projectTitle} />
        <div className={designSystem.skeleton.projectBadge} />
      </div>
      
      <div className={designSystem.skeleton.imageWide} />
      
      <div className={designSystem.skeleton.projectDescription}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={`${designSystem.skeleton.cardLine} ${
              index === lines - 1 ? 'w-5/6' : 'w-full'
            }`}
          />
        ))}
      </div>
      
      <div className={designSystem.skeleton.projectMetrics}>
        <div className={designSystem.skeleton.projectMetric} />
        <div className={designSystem.skeleton.projectMetric} />
        <div className={designSystem.skeleton.projectMetric} />
      </div>
    </div>
  );

  const renderMetricCard = () => (
    <div className={`${designSystem.skeleton.metric} ${className}`}>
      <div className={designSystem.skeleton.metricTitle} />
      <div className={designSystem.skeleton.metricValue} />
    </div>
  );

  const renderListItem = () => (
    <div className={`${designSystem.skeleton.listItem} ${className}`}>
      {showAvatar && (
        <div className={designSystem.skeleton.avatar} />
      )}
      <div className={designSystem.skeleton.listItemContent}>
        <div className={designSystem.skeleton.listItemTitle} />
        <div className={designSystem.skeleton.listItemSubtitle} />
      </div>
      {showBadges && (
        <div className={designSystem.skeleton.projectBadge} />
      )}
    </div>
  );

  const renderProfileCard = () => (
    <div className={`${designSystem.skeleton.card} ${className}`}>
      <div className="flex items-center space-x-4 mb-6">
        <div className={designSystem.skeleton.avatarLarge} />
        <div className="flex-1 space-y-2">
          <div className={designSystem.skeleton.cardTitle} />
          <div className={designSystem.skeleton.cardSubtitle} />
        </div>
      </div>
      
      <div className={designSystem.skeleton.cardContent}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={`${designSystem.skeleton.cardLine} ${
              index === lines - 1 ? 'w-2/3' : 'w-full'
            }`}
          />
        ))}
      </div>
      
      {showActions && (
        <div className="flex items-center space-x-3 mt-6">
          <div className={designSystem.skeleton.buttonLarge} />
          <div className={designSystem.skeleton.button} />
        </div>
      )}
    </div>
  );

  const renderModalCard = () => (
    <div className={`${designSystem.skeleton.modal} ${className}`}>
      <div className={designSystem.skeleton.modalHeader}>
        <div className={designSystem.skeleton.modalTitle} />
        <div className="w-6 h-6 bg-gray-200 rounded animate-shimmer" />
      </div>
      
      <div className={designSystem.skeleton.modalContent}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={`${designSystem.skeleton.cardLine} ${
              index === lines - 1 ? 'w-4/5' : 'w-full'
            }`}
          />
        ))}
      </div>
      
      <div className={designSystem.skeleton.modalFooter}>
        <div className={designSystem.skeleton.button} />
        <div className={designSystem.skeleton.button} />
      </div>
    </div>
  );

  const renderTableCard = () => (
    <div className={`${designSystem.skeleton.table} ${className}`}>
      <div className={designSystem.skeleton.tableHeader}>
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={designSystem.skeleton.tableHeaderCell} />
          ))}
        </div>
      </div>
      
      {Array.from({ length: lines }, (_, rowIndex) => (
        <div key={rowIndex} className={designSystem.skeleton.tableRow}>
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }, (_, colIndex) => (
              <div key={colIndex} className={designSystem.skeleton.tableCell} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  switch (variant) {
    case 'project':
      return renderProjectCard();
    case 'metric':
      return renderMetricCard();
    case 'list':
      return renderListItem();
    case 'profile':
      return renderProfileCard();
    case 'modal':
      return renderModalCard();
    case 'table':
      return renderTableCard();
    case 'default':
    default:
      return renderDefaultCard();
  }
};

export { SkeletonCard }; 