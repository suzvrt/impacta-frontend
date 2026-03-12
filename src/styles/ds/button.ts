/**
 * Design system: button variants and sizes
 * Uses inline-flex + items-center + justify-center + gap-2 so icon and text
 * stay vertically aligned in all buttons (no hardcoded alignment per page).
 */

const buttonContent = 'inline-flex items-center justify-center gap-2';

export const button = {
  primary: `${buttonContent} min-h-[44px] px-6 py-3 bg-impacta-500 text-white border-2 border-impacta-500 rounded-xl font-medium hover:bg-impacta-600 hover:border-impacta-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impacta-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  secondary: `${buttonContent} min-h-[44px] px-6 py-3 border-2 border-impacta-500 text-impacta-500 bg-transparent rounded-xl font-medium hover:bg-impacta-500/5 hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impacta-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  tertiary: `${buttonContent} min-h-[44px] px-6 py-3 bg-impacta-500/10 text-impacta-500 rounded-xl font-medium hover:bg-impacta-500/15 hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impacta-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  ghost: `${buttonContent} min-h-[44px] px-4 py-2 text-impacta-500 hover:bg-impacta-500/5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-impacta-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  outline: `${buttonContent} min-h-[44px] px-6 py-3 border-2 border-impacta-500/30 text-impacta-500 bg-transparent rounded-xl font-medium hover:bg-impacta-500/5 hover:border-impacta-500/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impacta-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  outlineDark: `${buttonContent} min-h-[44px] px-6 py-3 border-2 border-white/50 text-white bg-transparent rounded-xl font-medium hover:bg-white/10 hover:border-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  accent: `${buttonContent} min-h-[44px] px-6 py-3 bg-cyan-accent-500 text-impacta-500 rounded-xl font-bold hover:opacity-90 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-accent-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  impact: `${buttonContent} min-h-[44px] px-6 py-3 bg-impact-500 text-white rounded-xl font-medium hover:bg-impact-600 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impact-400 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  success: `${buttonContent} min-h-[44px] px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  warning: `${buttonContent} min-h-[44px] px-6 py-3 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  danger: `${buttonContent} min-h-[44px] px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base whitespace-nowrap`,
  large: `${buttonContent} min-h-[52px] px-8 py-4 text-base sm:text-lg font-semibold whitespace-nowrap`,
  small: `${buttonContent} px-4 py-2 text-sm font-medium whitespace-nowrap`,
  cta: `${buttonContent} w-full sm:w-auto bg-cyan-accent-500 hover:opacity-90 text-impacta-500 font-bold py-4 px-8 rounded-lg text-lg transition-opacity transform hover:scale-105 touch-manipulation whitespace-nowrap`,
  ctaSecondary: `${buttonContent} w-full sm:w-auto bg-transparent border-2 border-white/50 hover:bg-white/10 hover:border-white text-white font-medium py-4 px-8 rounded-lg text-lg transition-colors touch-manipulation whitespace-nowrap`,
} as const;
