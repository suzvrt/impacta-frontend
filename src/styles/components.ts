// É Divino Design System - Custom Navy Blue (#03244d)
// Mobile-First Optimized with specific brand navy color

export const designSystem = {
    // Cards - Clean design with custom navy borders
    card: {
      base: 'bg-white rounded-2xl shadow-md border border-navy/20',
      interactive: 'hover:shadow-lg hover:border-navy/30 transition-all duration-200 cursor-pointer',
      elevated: 'bg-white rounded-2xl shadow-lg border border-navy/25',
      padding: {
        sm: 'p-3 sm:p-4',
        md: 'p-4 sm:p-6',
        lg: 'p-6 sm:p-8'
      },
      variants: {
        default: 'bg-white',
        accent: 'bg-navy/5',
        subtle: 'bg-gray-50',
        navy: 'bg-navy text-white'
      }
    },
    
    // Buttons - Custom Navy Blue System
    button: {
      primary: 'min-h-[44px] px-6 py-3 bg-navy text-white border-2 border-navy rounded-xl font-medium hover:bg-navy-dark hover:border-navy-dark hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      secondary: 'min-h-[44px] px-6 py-3 border-2 border-navy text-navy rounded-xl font-medium hover:bg-navy/5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      tertiary: 'min-h-[44px] px-6 py-3 bg-navy/10 text-navy rounded-xl font-medium hover:bg-navy/15 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      ghost: 'min-h-[44px] px-4 py-2 text-navy hover:bg-navy/5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      outline: 'min-h-[44px] px-6 py-3 border-2 border-navy/30 text-navy bg-transparent rounded-xl font-medium hover:bg-navy/5 hover:border-navy/50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      accent: 'min-h-[44px] px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      success: 'min-h-[44px] px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      warning: 'min-h-[44px] px-6 py-3 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      danger: 'min-h-[44px] px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      large: 'min-h-[52px] px-8 py-4 text-base sm:text-lg font-semibold',
      small: 'min-h-[36px] px-4 py-2 text-xs sm:text-sm font-medium'
    },
    
    // Typography - Custom Navy Blue Hierarchy
    heading: {
      hero: 'text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-navy leading-tight',
      h1: 'text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy',
      h2: 'text-xl sm:text-2xl md:text-3xl font-bold text-navy',
      h3: 'text-lg sm:text-xl md:text-2xl font-semibold text-navy/90',
      h4: 'text-base sm:text-lg font-semibold text-navy/80',
      h5: 'text-sm sm:text-base font-semibold text-navy/70',
      subtitle: 'text-navy/70 leading-relaxed text-base sm:text-lg md:text-xl',
      lead: 'text-navy/80 leading-relaxed text-lg sm:text-xl md:text-2xl font-normal',
      body: 'text-gray-600 leading-relaxed text-sm sm:text-base',
      bodyLarge: 'text-gray-600 leading-relaxed text-base sm:text-lg',
      caption: 'text-xs sm:text-sm text-gray-500',
      small: 'text-xs text-gray-400'
    },

    // Form elements - Custom Navy System
    input: {
      base: 'w-full px-4 py-4 rounded-xl border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 text-base min-h-[48px] touch-manipulation',
      error: 'border-red-300 focus:ring-red-500',
      success: 'border-green-300 focus:ring-green-500'
    },
    
    select: {
      base: 'w-full px-4 py-4 rounded-xl border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-transparent transition-all duration-200 text-base min-h-[48px] touch-manipulation'
    },
    
    // Navigation - Custom Navy System
    nav: {
      link: 'text-navy hover:text-navy/70 transition-colors duration-200 font-medium py-2 px-3 rounded-lg min-h-[44px] flex items-center touch-manipulation',
      activeLink: 'text-navy font-semibold',
      breadcrumb: 'text-gray-600 hover:text-navy/70 transition-colors duration-200'
    },
    
    // Status badges - Updated for custom navy system
    badge: {
      base: 'inline-flex items-center px-3 py-2 rounded-full text-sm font-medium min-h-[32px]',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-amber-100 text-amber-800',
      error: 'bg-red-100 text-red-800',
      info: 'bg-blue-100 text-blue-800',
      primary: 'bg-navy/10 text-navy',
      secondary: 'bg-gray-100 text-gray-900'
    },
    
    // Investment status
    investmentStatus: {
      active: 'bg-green-100 text-green-800 border border-green-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      completed: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      pending: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      cancelled: 'bg-red-100 text-red-800 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation status
    moderationStatus: {
      submitted: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      under_review: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      approved: 'bg-green-100 text-green-800 border border-green-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      rejected: 'bg-red-100 text-red-800 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      changes_requested: 'bg-orange-100 text-orange-800 border border-orange-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation priority
    moderationPriority: {
      low: 'bg-gray-100 text-gray-700 border border-gray-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      normal: 'bg-blue-100 text-blue-700 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      high: 'bg-orange-100 text-orange-700 border border-orange-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      urgent: 'bg-red-100 text-red-700 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Progress indicators - Custom Navy
    progress: {
      bar: 'w-full h-3 bg-navy/10 rounded-full overflow-hidden',
      fill: 'h-full bg-navy rounded-full transition-all duration-300',
      text: 'text-sm font-medium text-navy'
    },
    
    // Dividers
    divider: {
      horizontal: 'w-full h-px bg-navy/20',
      vertical: 'w-px h-full bg-navy/20'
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
    error: 'bg-white rounded-2xl shadow-md border border-navy/20 p-6 sm:p-8 max-w-md mx-4 text-center',
    empty: 'bg-navy/5 rounded-2xl p-6 sm:p-8 max-w-md mx-auto text-center',
    
    // Tables - Custom Navy System
    table: {
      container: 'bg-white rounded-2xl shadow-md border border-navy/20 overflow-hidden overflow-x-auto',
      header: 'bg-navy/5 border-b border-navy/20',
      headerCell: 'px-4 sm:px-6 py-4 text-left text-sm font-semibold text-navy whitespace-nowrap',
      row: 'border-b border-navy/10 hover:bg-navy/5 transition-colors duration-200',
      cell: 'px-4 sm:px-6 py-4 text-sm text-gray-700',
      striped: 'even:bg-navy/3'
    },
    
    // Dashboard - Custom Navy Backgrounds
    dashboard: {
      grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6',
      statCard: 'bg-white rounded-2xl shadow-md border border-navy/20 p-4 sm:p-6',
      statIcon: 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4',
      statValue: 'text-2xl sm:text-3xl font-bold text-navy mb-2',
      statLabel: 'text-sm text-gray-600',
      chartContainer: 'bg-white rounded-2xl shadow-md border border-navy/20 p-4 sm:p-6'
    },

    // Moderation specific - Custom Navy System
    moderation: {
      queueCard: 'bg-white rounded-2xl shadow-md border border-navy/20 p-4 sm:p-6 hover:shadow-lg transition-shadow duration-200',
      actionButton: 'px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 min-h-[44px] touch-manipulation',
      filterPanel: 'bg-white rounded-2xl shadow-md border border-navy/20 p-4 sm:p-6 mb-4 sm:mb-6',
      historyItem: 'flex items-start space-x-3 sm:space-x-4 py-4 border-b border-navy/10 last:border-b-0',
      workloadCard: 'bg-white rounded-2xl shadow-md border border-navy/20 p-4 sm:p-6 space-y-4'
    },

    // Project Categories - Monochromatic Custom Navy Theme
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
      // Unified custom navy theme with opacity variations
      social: {
        background: 'bg-gradient-to-br from-navy/5 to-navy/10 hover:from-navy/10 hover:to-navy/15',
        border: 'border border-navy/20 hover:border-navy/30',
        icon: 'bg-navy',
        title: 'text-navy',
        count: 'text-navy/70',
        text: 'text-navy/70'
      },
      education: {
        background: 'bg-gradient-to-br from-navy/10 to-navy/15 hover:from-navy/15 hover:to-navy/20',
        border: 'border border-navy/25 hover:border-navy/35',
        icon: 'bg-navy',
        title: 'text-navy',
        count: 'text-navy/80',
        text: 'text-navy/80'
      },
      environment: {
        background: 'bg-gradient-to-br from-navy/15 to-navy/20 hover:from-navy/20 hover:to-navy/25',
        border: 'border border-navy/30 hover:border-navy/40',
        icon: 'bg-navy',
        title: 'text-navy',
        count: 'text-navy/80',
        text: 'text-navy/80'
      },
      health: {
        background: 'bg-gradient-to-br from-navy/20 to-navy/25 hover:from-navy/25 hover:to-navy/30',
        border: 'border border-navy/35 hover:border-navy/45',
        icon: 'bg-navy',
        title: 'text-navy',
        count: 'text-navy/90',
        text: 'text-navy/90'
      },
      culture: {
        background: 'bg-gradient-to-br from-navy/25 to-navy/30 hover:from-navy/30 hover:to-navy/35',
        border: 'border border-navy/40 hover:border-navy/50',
        icon: 'bg-navy',
        title: 'text-navy',
        count: 'text-navy/90',
        text: 'text-navy/90'
      },
      technology: {
        background: 'bg-gradient-to-br from-navy/30 to-navy/35 hover:from-navy/35 hover:to-navy/40',
        border: 'border border-navy/45 hover:border-navy/55',
        icon: 'bg-navy',
        title: 'text-navy',
        count: 'text-navy',
        text: 'text-navy'
      }
    }
}; 