/**
 * Design system: card base, variants, padding
 */

export const card = {
  base: 'rounded-lg border transition-all duration-200',
  interactive: 'bg-white border-taupe/30 shadow-sm hover:shadow-md cursor-pointer hover:shadow-lg hover:scale-[1.02] transform transition-all duration-200',
  elevated: 'bg-white border-taupe/30 shadow-lg hover:shadow-xl transition-shadow duration-200',
  glass: 'bg-white border-taupe/30 shadow-lg',
  darkGlass: 'bg-white border-taupe/30 shadow-lg',
  padding: {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  },
  variants: {
    default: 'bg-white border-taupe/30 shadow-sm hover:shadow-md',
    accent: 'bg-white border-impacta-cyan/20 shadow-sm hover:shadow-md',
    subtle: 'bg-white border-gray-100 shadow-sm hover:shadow-md',
    impacta: 'bg-white border-impacta-blue/20 shadow-sm hover:shadow-md',
    navy: 'bg-white border-navy/20 shadow-sm hover:shadow-md',
    success: 'bg-white border-green-200 shadow-sm hover:shadow-md',
    warning: 'bg-white border-yellow-200 shadow-sm hover:shadow-md',
    danger: 'bg-white border-red-200 shadow-sm hover:shadow-md',
    info: 'bg-white border-blue-200 shadow-sm hover:shadow-md',
    dark: 'bg-white border-gray-700 text-gray-900 shadow-sm hover:shadow-md',
    light: 'bg-white border-gray-100 shadow-sm hover:shadow-md',
    interactive: 'hover:bg-alabaster hover:border-taupe/50 cursor-pointer',
    stats: 'bg-white border-taupe/30 shadow-sm hover:shadow-md',
    hero: 'bg-white border-impacta-blue/30 shadow-lg hover:shadow-xl',
    feature: 'bg-white border-gray-200 shadow-md hover:shadow-lg hover:border-impacta-blue/30 transition-all duration-300',
  },
} as const;
