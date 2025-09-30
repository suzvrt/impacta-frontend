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

// Enhanced Back Icon Component with animation
const BackIcon = ({ isHovered = false }: { isHovered?: boolean }) => (
  <svg 
    className={`w-5 h-5 transition-transform duration-200 ${isHovered ? '-translate-x-0.5' : 'translate-x-0'}`} 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24"
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2.5} 
      d="M15 19l-7-7 7-7" 
    />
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
// Enhanced Back Button Component with advanced animations
const EnhancedBackButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);

  const handleClick = () => {
    console.log('🔥 Botão de voltar clicado!');
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => {
        console.log('🎯 Mouse entrou no botão!');
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        console.log('👋 Mouse saiu do botão!');
        setIsHovered(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      className="group relative flex items-center gap-2.5 px-4 py-2.5 bg-red-500 border-2 border-red-600 rounded-xl text-white font-bold text-sm hover:bg-red-600 hover:border-red-700 hover:shadow-lg hover:shadow-red-300 active:scale-[0.98] active:bg-red-700 transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 touch-manipulation overflow-hidden"
      aria-label="Voltar para página anterior"
      style={{ 
        background: isHovered ? 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' : '#ef4444',
        transform: isPressed ? 'scale(0.98)' : 'scale(1)',
        boxShadow: isHovered ? '0 10px 25px rgba(239, 68, 68, 0.3)' : '0 4px 6px rgba(239, 68, 68, 0.1)'
      }}
    >
      {/* Animated Background Glow */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-400 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Wave Effect on Hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-300 via-red-400 to-red-300 opacity-0 group-hover:opacity-100 transform scale-x-0 group-hover:scale-x-100 transition-all duration-500 ease-out origin-left" />
      
      {/* Icon with Animation */}
      <div className="relative z-10 flex items-center justify-center">
        <BackIcon isHovered={isHovered} />
      </div>
      
      {/* Text with subtle slide animation */}
      <span className="relative z-10 transition-all duration-200">
        🔥 VOLTAR 🔥
      </span>
      
      {/* Enhanced ripple effect on click */}
      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
        <div className={`absolute inset-0 bg-red-300 ${isPressed ? 'scale-100 opacity-100' : 'scale-0 opacity-0'} transition-all duration-150 ease-out transform origin-center`} />
      </div>
      
      {/* Subtle border animation */}
      <div className={`absolute inset-0 rounded-xl border-2 border-transparent ${isHovered ? 'border-red-400' : 'border-transparent'} transition-all duration-200`} />
    </button>
  );
};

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
      {/* Left Side - Enhanced Navigation Button */}
      <div className="flex items-center">
        {showBack && <EnhancedBackButton onClick={handleBack} />}
      </div>

      {/* Right Side - Action Buttons */}
      {actions.length > 0 && (
        <div className="flex space-x-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant || 'outline'}
              onClick={action.onClick}
              icon={action.icon}
              iconPosition="left"
            >
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default NavigationHeader; 