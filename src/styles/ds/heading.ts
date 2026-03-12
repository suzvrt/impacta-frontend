/**
 * Design system: typography / heading hierarchy
 */

export const heading = {
  hero: 'text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight md:leading-tight text-white',
  heroDark: 'text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight md:leading-tight text-impacta-500',
  heroAccent: 'text-cyan-accent-500',
  h1: 'text-2xl sm:text-3xl md:text-4xl font-extrabold text-impacta-500',
  h2: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-impacta-500',
  h3: 'text-lg sm:text-xl md:text-2xl font-semibold text-impacta-500/90',
  h4: 'text-base sm:text-lg font-semibold text-impacta-500/80',
  h5: 'text-sm sm:text-base font-semibold text-impacta-500/70',
  subtitle: 'text-impacta-500/70 leading-relaxed text-base sm:text-lg md:text-xl',
  subtitleLight: 'text-white/90 leading-relaxed text-base sm:text-lg md:text-xl',
  lead: 'max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed',
  body: 'text-gray-600 leading-relaxed text-sm sm:text-base',
  bodyLarge: 'text-gray-600 leading-relaxed text-base sm:text-lg',
  bodyLight: 'text-gray-300 leading-relaxed',
  bodyDark: 'text-impacta-500/80 leading-relaxed text-sm sm:text-base',
  caption: 'text-xs sm:text-sm text-gray-500',
  captionDark: 'text-xs sm:text-sm text-impacta-500/60',
  small: 'text-xs text-gray-400',
  smallDark: 'text-xs text-impacta-500/50',
  landingSection: 'text-3xl lg:text-4xl font-extrabold',
  landingSubtitle: 'mt-4 max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed',
} as const;
