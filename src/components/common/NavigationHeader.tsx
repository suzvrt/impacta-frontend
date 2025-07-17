import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';

interface NavigationAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  icon?: React.ReactNode;
}

interface NavigationHeaderProps {
  /** Show the back button */
  showBack?: boolean;
  /** Action buttons to display on the right */
  actions?: NavigationAction[];
  /** Additional CSS classes */
  className?: string;
}

// Back Icon Component
const BackIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

/**
 * NavigationHeader - Reusable navigation component for consistent page navigation
 * 
 * Features:
 * - Back button for browser-style navigation
 * - Customizable action buttons
 * - Responsive design with proper spacing
 * - Follows design system patterns
 * 
 * @example
 * <NavigationHeader 
 *   showBack={true}
 *   actions={[
 *     { label: 'Create Project', onClick: () => navigate('/project-registration'), variant: 'primary' },
 *     { label: 'View All', onClick: () => navigate('/projects'), variant: 'outline' }
 *   ]}
 * />
 */
export const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  showBack = true,
  actions = [],
  className = ''
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className={`${designSystem.navigation.header} ${className}`}>
      {/* Left Side - Navigation Button */}
      <div className="flex items-center">
        {showBack && (
          <Button
            variant={'secondary'}
            onClick={handleBack}
            className="flex items-center space-x-2"
            aria-label="Ir para página anterior"
          >
            <BackIcon />
            <span>Voltar</span>
          </Button>
        )}
      </div>

      {/* Right Side - Action Buttons */}
      {actions.length > 0 && (
        <div className="flex space-x-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant || 'outline'}
              onClick={action.onClick}
              className="flex items-center space-x-2"
            >
              {action.icon && action.icon}
              <span>{action.label}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default NavigationHeader; 