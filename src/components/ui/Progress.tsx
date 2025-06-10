import { designSystem } from '../../styles/components';

interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  label?: string;
}

export const Progress = ({ 
  value, 
  max = 100, 
  size = 'md',
  showText = true,
  className = '',
  label
}: ProgressProps) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };
  
  return (
    <div className={`${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className={designSystem.heading.caption}>{label}</span>
          {showText && (
            <span className={designSystem.progress.text}>
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`${designSystem.progress.bar} ${sizeClasses[size]}`}>
        <div 
          className={designSystem.progress.fill}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {!label && showText && (
        <div className="flex justify-end mt-1">
          <span className={designSystem.progress.text}>
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
}; 