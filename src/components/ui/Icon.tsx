import React from 'react';
import { designSystem } from '../../styles/components';

export type IconSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'touch';
export type IconVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'accent'
  | 'impacta'
  | 'navy';

export interface IconProps {
  children: React.ReactNode;
  size?: IconSize;
  variant?: IconVariant;
  interactive?: boolean;
  className?: string;
  showBackground?: boolean;
  bgColor?: string;
  textColor?: string;
  ariaLabel?: string;
}

const variantMap: Record<IconVariant, { bg: string; text: string }> = {
  default: { bg: 'bg-gray-100', text: 'text-gray-600' },
  primary: { bg: 'bg-impacta-500/10', text: 'text-impacta-500' },
  success: { bg: 'bg-green-100', text: 'text-green-600' },
  warning: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
  danger: { bg: 'bg-red-100', text: 'text-red-600' },
  info: { bg: 'bg-blue-100', text: 'text-blue-600' },
  accent: { bg: 'bg-impacta-cyan/10', text: 'text-impacta-cyan' },
  impacta: { bg: 'bg-impacta-blue/10', text: 'text-impacta-blue' },
  navy: { bg: 'bg-navy/10', text: 'text-navy' },
};

const sizeMap: Record<IconSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
  '2xl': 'w-12 h-12',
  touch: 'w-6 min-w-[24px] min-h-[24px]',
};

const paddingMap: Record<IconSize, string> = {
  sm: 'p-1',
  md: 'p-1.5',
  lg: 'p-2',
  xl: 'p-2.5',
  '2xl': 'p-3',
  touch: 'p-3',
};

export const Icon: React.FC<IconProps> = ({
  children,
  size = 'lg',
  variant = 'default',
  interactive = false,
  className = '',
  showBackground = true,
  bgColor,
  textColor,
  ariaLabel,
}) => {
  const sizeClasses = sizeMap[size] || '';
  const variantColors = variantMap[variant];
  const backgroundClass = bgColor || (showBackground ? variantColors.bg : '');
  const textClass = textColor || (showBackground ? variantColors.text : 'text-current');
  const paddingClass = paddingMap[size] || '';
  const baseClasses = [
    'flex items-center justify-center',
    'rounded-lg',
    sizeClasses,
    paddingClass,
    backgroundClass,
    textClass,
    interactive ? designSystem.touch.interactive : '',
    interactive ? designSystem.microInteractions?.iconScale || '' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={baseClasses}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      tabIndex={interactive ? 0 : undefined}
    >
      {children}
    </div>
  );
};

export const IconSizes: Record<IconSize, IconSize> = {
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
  '2xl': '2xl',
  touch: 'touch',
};

export const IconVariants: Record<IconVariant, IconVariant> = {
  default: 'default',
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'info',
  accent: 'accent',
  impacta: 'impacta',
  navy: 'navy',
}; 