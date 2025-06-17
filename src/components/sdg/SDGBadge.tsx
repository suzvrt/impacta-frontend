import { SDGIcon, sdgTitles } from './SDGIcon';

interface SDGBadgeProps {
  sdg: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'icon' | 'badge' | 'combined';
  className?: string;
  onClick?: () => void;
}

// Updated SDG colors based on official UN SDG colors (approximated with Tailwind)
const sdgColors: Record<number, { bg: string; text: string; border: string }> = {
  1: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  2: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  3: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  4: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  5: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  6: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200' },
  7: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  8: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  9: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  10: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-200' },
  11: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  12: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  13: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  14: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
  15: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  16: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
  17: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
};

export const SDGBadge = ({ 
  sdg, 
  size = 'md', 
  variant = 'combined', 
  className = '',
  onClick 
}: SDGBadgeProps) => {
  const colors = sdgColors[sdg] || { bg: 'bg-secondary-100', text: 'text-secondary-800', border: 'border-secondary-200' };
  const title = sdgTitles[sdg] || 'ODS Desconhecido';
  
  const sizeClasses = {
    sm: {
      container: 'min-h-[32px] px-2 py-0.5 text-xs gap-1', // Match Badge component sizing
      icon: 'xs' as const,
      text: 'text-xs'
    },
    md: {
      container: 'min-h-[36px] px-3 py-1 text-sm gap-2', // Consistent with Badge
      icon: 'sm' as const,
      text: 'text-sm'
    },
    lg: {
      container: 'min-h-[40px] px-4 py-1.5 text-base gap-2', // Consistent with Badge
      icon: 'md' as const,
      text: 'text-base'
    },
  };

  const baseClasses = `
    inline-flex items-center justify-center font-medium
    rounded-full border transition-all duration-200
    ${onClick ? 'cursor-pointer hover:scale-105' : 'cursor-help'}
    ${colors.bg} ${colors.text} ${colors.border}
    ${sizeClasses[size].container}
    ${className}
  `;

  if (variant === 'icon') {
    return (
      <div className={baseClasses} title={`ODS ${sdg}: ${title}`} onClick={onClick}>
        <SDGIcon sdg={sdg} size={sizeClasses[size].icon} showTooltip={false} />
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div className={baseClasses} title={`ODS ${sdg}: ${title}`} onClick={onClick}>
        ODS {sdg}
      </div>
    );
  }

  // Combined variant (default)
  return (
    <div className={baseClasses} title={`ODS ${sdg}: ${title}`} onClick={onClick}>
      <SDGIcon sdg={sdg} size={sizeClasses[size].icon} showTooltip={false} />
      <span className={sizeClasses[size].text}>ODS {sdg}</span>
    </div>
  );
}; 