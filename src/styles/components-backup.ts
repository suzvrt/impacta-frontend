// Impacta Brasil Design System - Navy Blue Test Version
// Use this file to test the new navy blue design system

export const designSystem = {
    // Cards - Updated to remove glassmorphism
    card: {
      base: 'bg-white rounded-2xl shadow-md border border-slate-200',
      interactive: 'hover:shadow-lg hover:border-slate-300 transition-all duration-200 cursor-pointer',
      elevated: 'bg-white rounded-2xl shadow-lg border border-slate-300',
      padding: {
        sm: 'p-3 sm:p-4',
        md: 'p-4 sm:p-6',
        lg: 'p-6 sm:p-8'
      },
      variants: {
        default: 'bg-white',
        accent: 'bg-slate-50',
        subtle: 'bg-gray-50',
        navy: 'bg-slate-800 text-white'
      }
    },
    
    // Buttons - Updated to solid colors (Navy Blue System)
    button: {
      primary: 'min-h-[44px] px-6 py-3 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-900 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      secondary: 'min-h-[44px] px-6 py-3 border-2 border-slate-800 text-slate-800 rounded-xl font-medium hover:bg-slate-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      tertiary: 'min-h-[44px] px-6 py-3 bg-slate-100 text-slate-800 rounded-xl font-medium hover:bg-slate-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      ghost: 'min-h-[44px] px-4 py-2 text-slate-800 hover:bg-slate-50 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      outline: 'min-h-[44px] px-6 py-3 border-2 border-slate-300 text-slate-700 bg-transparent rounded-xl font-medium hover:bg-slate-50 hover:border-slate-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      accent: 'min-h-[44px] px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      success: 'min-h-[44px] px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      warning: 'min-h-[44px] px-6 py-3 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      danger: 'min-h-[44px] px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      large: 'min-h-[52px] px-8 py-4 text-base sm:text-lg font-semibold',
      small: 'min-h-[36px] px-4 py-2 text-xs sm:text-sm font-medium'
    },
    
    // Typography - Removed gradient text, increased weights
    heading: {
      hero: 'text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight',
      h1: 'text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900',
      h2: 'text-xl sm:text-2xl md:text-3xl font-bold text-slate-800',
      h3: 'text-lg sm:text-xl md:text-2xl font-semibold text-slate-700',
      h4: 'text-base sm:text-lg font-semibold text-slate-700',
      h5: 'text-sm sm:text-base font-semibold text-slate-600',
      subtitle: 'text-slate-600 leading-relaxed text-base sm:text-lg md:text-xl',
      lead: 'text-slate-700 leading-relaxed text-lg sm:text-xl md:text-2xl font-normal',
      body: 'text-gray-600 leading-relaxed text-sm sm:text-base',
      bodyLarge: 'text-gray-600 leading-relaxed text-base sm:text-lg',
      caption: 'text-xs sm:text-sm text-gray-500',
      small: 'text-xs text-gray-400'
    },

    // Form elements - Updated for navy system
    input: {
      base: 'w-full px-4 py-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 text-base min-h-[48px] touch-manipulation',
      error: 'border-red-300 focus:ring-red-500',
      success: 'border-green-300 focus:ring-green-500'
    },
    
    select: {
      base: 'w-full px-4 py-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 text-base min-h-[48px] touch-manipulation'
    },
    
    // Navigation - Updated for navy system
    nav: {
      link: 'text-slate-800 hover:text-slate-500 transition-colors duration-200 font-medium py-2 px-3 rounded-lg min-h-[44px] flex items-center touch-manipulation',
      activeLink: 'text-slate-500 font-semibold',
      breadcrumb: 'text-gray-600 hover:text-slate-600 transition-colors duration-200'
    },
    
    // Status badges - Updated for navy system
    badge: {
      base: 'inline-flex items-center px-3 py-2 rounded-full text-sm font-medium min-h-[32px]',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-amber-100 text-amber-800',
      error: 'bg-red-100 text-red-800',
      info: 'bg-blue-100 text-blue-800',
      primary: 'bg-slate-100 text-slate-900',
      secondary: 'bg-gray-100 text-gray-900'
    },
    
    // Investment status - Updated for navy system
    investmentStatus: {
      active: 'bg-green-100 text-green-800 border border-green-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      completed: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      pending: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      cancelled: 'bg-red-100 text-red-800 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation status - Updated for navy system
    moderationStatus: {
      submitted: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      under_review: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      approved: 'bg-green-100 text-green-800 border border-green-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      rejected: 'bg-red-100 text-red-800 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      changes_requested: 'bg-orange-100 text-orange-800 border border-orange-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation priority - Updated for navy system
    moderationPriority: {
      low: 'bg-gray-100 text-gray-700 border border-gray-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      normal: 'bg-blue-100 text-blue-700 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      high: 'bg-orange-100 text-orange-700 border border-orange-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      urgent: 'bg-red-100 text-red-700 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Progress indicators - Updated for navy system
    progress: {
      bar: 'w-full h-3 bg-slate-100 rounded-full overflow-hidden',
      fill: 'h-full bg-slate-600 rounded-full transition-all duration-300',
      text: 'text-sm font-medium text-slate-900'
    },
    
    // Dividers
    divider: {
      horizontal: 'w-full h-px bg-slate-200',
      vertical: 'w-px h-full bg-slate-200'
    },
    
    // Icons
    icon: {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
      xl: 'w-8 h-8',
      touch: 'w-6 h-6 min-w-[24px] min-h-[24px]'
    },
    
    // Layout
    container: 'container mx-auto px-4 py-6 sm:py-8',
    section: 'mb-6 sm:mb-8 md:mb-12',
    loading: 'flex justify-center items-center min-h-screen',
    error: 'bg-white rounded-2xl shadow-md border border-slate-200 p-6 sm:p-8 max-w-md mx-4 text-center',
    empty: 'bg-slate-50 rounded-2xl p-6 sm:p-8 max-w-md mx-auto text-center',
    
    // Tables - Updated for navy system
    table: {
      container: 'bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden overflow-x-auto',
      header: 'bg-slate-50 border-b border-slate-200',
      headerCell: 'px-4 sm:px-6 py-4 text-left text-sm font-semibold text-slate-900 whitespace-nowrap',
      row: 'border-b border-slate-100 hover:bg-slate-25 transition-colors duration-200',
      cell: 'px-4 sm:px-6 py-4 text-sm text-gray-700',
      striped: 'even:bg-slate-25'
    },
    
    // Dashboard - Updated to solid backgrounds
    dashboard: {
      grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6',
      statCard: 'bg-white rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6',
      statIcon: 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4',
      statValue: 'text-2xl sm:text-3xl font-bold text-slate-900 mb-2',
      statLabel: 'text-sm text-gray-600',
      chartContainer: 'bg-white rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6'
    },

    // Moderation specific - Updated for navy system
    moderation: {
      queueCard: 'bg-white rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6 hover:shadow-lg transition-shadow duration-200',
      actionButton: 'px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 min-h-[44px] touch-manipulation',
      filterPanel: 'bg-white rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6 mb-4 sm:mb-6',
      historyItem: 'flex items-start space-x-3 sm:space-x-4 py-4 border-b border-slate-100 last:border-b-0',
      workloadCard: 'bg-white rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6 space-y-4'
    },

    // Project Categories - Monochromatic navy theme
    categories: {
      card: {
        base: 'group h-full flex flex-col transition-all duration-300 hover:scale-105 cursor-pointer',
        header: 'flex items-start gap-4 mb-4',
        icon: 'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300',
        content: 'flex-1 min-w-0',
        title: 'mb-1 leading-tight',
        count: '',
        description: 'flex-1',
        text: 'leading-relaxed'
      },
      // Unified navy theme instead of rainbow colors
      social: {
        background: 'bg-gradient-to-br from-slate-50 to-slate-100/50 hover:from-slate-100 hover:to-slate-200/50',
        border: 'border border-slate-200/50 hover:border-slate-300/70',
        icon: 'bg-slate-700',
        title: 'text-slate-800',
        count: 'text-slate-600',
        text: 'text-slate-600'
      },
      education: {
        background: 'bg-gradient-to-br from-slate-100 to-slate-200/50 hover:from-slate-200 hover:to-slate-300/50',
        border: 'border border-slate-300/50 hover:border-slate-400/70',
        icon: 'bg-slate-800',
        title: 'text-slate-900',
        count: 'text-slate-700',
        text: 'text-slate-700'
      },
      environment: {
        background: 'bg-gradient-to-br from-slate-200 to-slate-300/50 hover:from-slate-300 hover:to-slate-400/50',
        border: 'border border-slate-400/50 hover:border-slate-500/70',
        icon: 'bg-slate-600',
        title: 'text-slate-800',
        count: 'text-slate-600',
        text: 'text-slate-600'
      },
      health: {
        background: 'bg-gradient-to-br from-slate-150 to-slate-250/50 hover:from-slate-250 hover:to-slate-350/50',
        border: 'border border-slate-350/50 hover:border-slate-450/70',
        icon: 'bg-slate-500',
        title: 'text-slate-700',
        count: 'text-slate-500',
        text: 'text-slate-500'
      },
      culture: {
        background: 'bg-gradient-to-br from-slate-300 to-slate-400/50 hover:from-slate-400 hover:to-slate-500/50',
        border: 'border border-slate-500/50 hover:border-slate-600/70',
        icon: 'bg-slate-700',
        title: 'text-slate-800',
        count: 'text-slate-600',
        text: 'text-slate-600'
      },
      technology: {
        background: 'bg-gradient-to-br from-slate-400 to-slate-500/50 hover:from-slate-500 hover:to-slate-600/50',
        border: 'border border-slate-600/50 hover:border-slate-700/70',
        icon: 'bg-slate-800',
        title: 'text-slate-900',
        count: 'text-slate-700',
        text: 'text-slate-700'
      }
    }
}; 