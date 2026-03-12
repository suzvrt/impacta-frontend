/**
 * Design system: loading states
 */

export const loading = {
  spinner: 'animate-spin rounded-full h-8 w-8 border-b-2 border-impacta-500',
  skeleton: 'animate-pulse bg-impacta-500/10 rounded',
  overlay: 'fixed inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-[9999] transition-all duration-300',
  container: 'flex items-center justify-center p-8',
  text: 'text-impacta-500/70 text-sm mt-2',
  pageContainer: 'min-h-screen flex items-center justify-center bg-alabaster',
  card: 'bg-white rounded-2xl shadow-xl border border-impacta-500/20 p-8 max-w-sm w-full mx-4',
  cardMinimal: 'bg-white rounded-xl shadow-lg border border-impacta-500/20 p-6',
  dots: 'flex items-center justify-center space-x-1',
  dot: 'w-2 h-2 bg-impacta-500/40 rounded-full animate-bounce',
  message: 'text-impacta-500/80 text-base font-medium text-center',
  brand: 'flex items-center space-x-3 mb-2',
  brandIcon: 'w-8 h-8 rounded-full bg-impacta-500 flex items-center justify-center',
  brandText: 'text-xl font-bold text-impacta-500',
} as const;
