// Design system component classes - Mobile-First Optimized
export const designSystem = {
    // Cards
    card: {
      base: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20',
      interactive: 'hover:shadow-brand-lg transition-shadow duration-200 cursor-pointer', // Removed scale transform for mobile performance
      elevated: 'bg-white rounded-2xl shadow-brand-lg border border-primary-100/50',
      padding: {
        sm: 'p-3 sm:p-4', // Mobile-first padding
        md: 'p-4 sm:p-6',
        lg: 'p-6 sm:p-8'
      },
      variants: {
        default: 'bg-white/80 backdrop-blur-sm',
        solid: 'bg-white',
        gradient: 'bg-brand-gradient-light',
        accent: 'bg-accent-50'
      }
    },
    
    // Buttons - Mobile-First with proper touch targets
    button: {
      primary: 'min-h-[44px] px-6 py-3 bg-brand-gradient text-white rounded-xl font-medium hover:shadow-brand-lg transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      secondary: 'min-h-[44px] px-6 py-3 border-2 border-primary-500 text-primary-900 rounded-xl font-medium hover:bg-primary-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      tertiary: 'min-h-[44px] px-6 py-3 bg-primary-100 text-primary-900 rounded-xl font-medium hover:bg-primary-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      ghost: 'min-h-[44px] px-4 py-2 text-primary-900 hover:bg-primary-50 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      outline: 'min-h-[44px] px-6 py-3 border-2 border-primary-300 text-primary-700 bg-transparent rounded-xl font-medium hover:bg-primary-50 hover:border-primary-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      accent: 'min-h-[44px] px-6 py-3 bg-accent-500 text-white rounded-xl font-medium hover:bg-accent-600 hover:shadow-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      success: 'min-h-[44px] px-6 py-3 bg-success-500 text-white rounded-xl font-medium hover:bg-success-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-success-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      warning: 'min-h-[44px] px-6 py-3 bg-warning-500 text-white rounded-xl font-medium hover:bg-warning-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-warning-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      danger: 'min-h-[44px] px-6 py-3 bg-error-500 text-white rounded-xl font-medium hover:bg-error-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-error-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
      // Size variants
      large: 'min-h-[52px] px-8 py-4 text-base sm:text-lg font-semibold',
      small: 'min-h-[36px] px-4 py-2 text-xs sm:text-sm font-medium'
    },
    
    // Typography - Mobile-First responsive
    heading: {
      hero: 'text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold bg-brand-gradient text-transparent bg-clip-text leading-tight',
      h1: 'text-2xl sm:text-3xl md:text-4xl font-bold bg-brand-gradient text-transparent bg-clip-text',
      h2: 'text-xl sm:text-2xl md:text-3xl font-semibold text-primary-900',
      h3: 'text-lg sm:text-xl md:text-2xl font-medium text-primary-900',
      h4: 'text-base sm:text-lg font-medium text-primary-900',
      h5: 'text-sm sm:text-base font-medium text-primary-900',
      subtitle: 'text-primary-700 leading-relaxed text-base sm:text-lg md:text-xl',
      lead: 'text-primary-900/80 leading-relaxed text-lg sm:text-xl md:text-2xl font-light',
      body: 'text-secondary-700 leading-relaxed text-sm sm:text-base',
      bodyLarge: 'text-secondary-700 leading-relaxed text-base sm:text-lg',
      caption: 'text-xs sm:text-sm text-secondary-600',
      small: 'text-xs text-secondary-500'
    },
    
    // Layout - Mobile-First
    container: 'container mx-auto px-4 py-6 sm:py-8',
    section: 'mb-6 sm:mb-8 md:mb-12',
    
    // States
    loading: 'flex justify-center items-center min-h-screen',
    error: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand p-6 sm:p-8 max-w-md mx-4 text-center',
    empty: 'bg-primary-50 rounded-2xl p-6 sm:p-8 max-w-md mx-auto text-center',
    
    // Form elements - Mobile-First with better touch targets
    input: {
      base: 'w-full px-4 py-4 rounded-xl border border-primary-200 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 placeholder:text-secondary-400 text-base min-h-[48px] touch-manipulation', // Prevent zoom on iOS
      error: 'border-error-300 focus:ring-error-500',
      success: 'border-success-300 focus:ring-success-500'
    },
    
    // Select elements - Mobile-First
    select: {
      base: 'w-full px-4 py-4 rounded-xl border border-primary-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 text-base min-h-[48px] touch-manipulation'
    },
    
    // Navigation - Mobile-First
    nav: {
      link: 'text-primary-900 hover:text-primary-500 transition-colors duration-200 font-medium py-2 px-3 rounded-lg min-h-[44px] flex items-center touch-manipulation',
      activeLink: 'text-primary-500 font-semibold',
      breadcrumb: 'text-secondary-600 hover:text-primary-600 transition-colors duration-200'
    },
    
    // Status badges - Mobile-First
    badge: {
      base: 'inline-flex items-center px-3 py-2 rounded-full text-sm font-medium min-h-[32px]',
      success: 'bg-success-100 text-success-800',
      warning: 'bg-warning-100 text-warning-800',
      error: 'bg-error-100 text-error-800',
      info: 'bg-accent-100 text-accent-800',
      primary: 'bg-primary-100 text-primary-900',
      secondary: 'bg-secondary-100 text-secondary-900'
    },
    
    // Investment status - Mobile-First
    investmentStatus: {
      active: 'bg-success-100 text-success-800 border border-success-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      completed: 'bg-accent-100 text-accent-800 border border-accent-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      pending: 'bg-warning-100 text-warning-800 border border-warning-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      cancelled: 'bg-error-100 text-error-800 border border-error-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation status - Mobile-First
    moderationStatus: {
      submitted: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      under_review: 'bg-yellow-100 text-yellow-800 border border-yellow-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      approved: 'bg-success-100 text-success-800 border border-success-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      rejected: 'bg-error-100 text-error-800 border border-error-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      changes_requested: 'bg-orange-100 text-orange-800 border border-orange-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation priority - Mobile-First
    moderationPriority: {
      low: 'bg-gray-100 text-gray-700 border border-gray-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      normal: 'bg-blue-100 text-blue-700 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      high: 'bg-orange-100 text-orange-700 border border-orange-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      urgent: 'bg-red-100 text-red-700 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Progress indicators - Mobile-First
    progress: {
      bar: 'w-full h-3 bg-primary-100 rounded-full overflow-hidden', // Slightly larger for mobile
      fill: 'h-full bg-brand-gradient rounded-full transition-all duration-300',
      text: 'text-sm font-medium text-primary-900'
    },
    
    // Dividers
    divider: {
      horizontal: 'w-full h-px bg-primary-200',
      vertical: 'w-px h-full bg-primary-200'
    },
    
    // Icons - Mobile-First
    icon: {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
      xl: 'w-8 h-8',
      touch: 'w-6 h-6 min-w-[24px] min-h-[24px]' // Minimum touch-friendly icon size
    },
    
    // Tables - Mobile-First (consider using cards on mobile instead)
    table: {
      container: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20 overflow-hidden overflow-x-auto',
      header: 'bg-primary-50 border-b border-primary-200',
      headerCell: 'px-4 sm:px-6 py-4 text-left text-sm font-semibold text-primary-900 whitespace-nowrap',
      row: 'border-b border-primary-100 hover:bg-primary-25 transition-colors duration-200',
      cell: 'px-4 sm:px-6 py-4 text-sm text-secondary-700',
      striped: 'even:bg-primary-25'
    },
    
    // Dashboard - Mobile-First
    dashboard: {
      grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6',
      statCard: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20 p-4 sm:p-6',
      statIcon: 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4',
      statValue: 'text-2xl sm:text-3xl font-bold text-primary-900 mb-2',
      statLabel: 'text-sm text-secondary-600',
      chartContainer: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20 p-4 sm:p-6'
    },
    
    // Moderation specific - Mobile-First
    moderation: {
      queueCard: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20 p-4 sm:p-6 hover:shadow-brand-lg transition-shadow duration-200',
      actionButton: 'px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 min-h-[44px] touch-manipulation',
      filterPanel: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20 p-4 sm:p-6 mb-4 sm:mb-6',
      historyItem: 'flex items-start space-x-3 sm:space-x-4 py-4 border-b border-primary-100 last:border-b-0',
      workloadCard: 'bg-white/80 backdrop-blur-sm rounded-2xl shadow-brand border border-white/20 p-4 sm:p-6 space-y-4'
    },

    // Project Categories - Mobile-First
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
      social: {
        background: 'bg-gradient-to-br from-green-50 to-green-100/50 hover:from-green-100 hover:to-green-200/50',
        border: 'border border-green-200/50 hover:border-green-300/70',
        icon: 'bg-green-500',
        title: 'text-green-800',
        count: 'text-green-700',
        text: 'text-green-800/80'
      },
      education: {
        background: 'bg-gradient-to-br from-blue-50 to-blue-100/50 hover:from-blue-100 hover:to-blue-200/50',
        border: 'border border-blue-200/50 hover:border-blue-300/70',
        icon: 'bg-blue-500',
        title: 'text-blue-800',
        count: 'text-blue-700',
        text: 'text-blue-800/80'
      },
      environment: {
        background: 'bg-gradient-to-br from-emerald-50 to-emerald-100/50 hover:from-emerald-100 hover:to-emerald-200/50',
        border: 'border border-emerald-200/50 hover:border-emerald-300/70',
        icon: 'bg-emerald-500',
        title: 'text-emerald-800',
        count: 'text-emerald-700',
        text: 'text-emerald-800/80'
      },
      health: {
        background: 'bg-gradient-to-br from-rose-50 to-rose-100/50 hover:from-rose-100 hover:to-rose-200/50',
        border: 'border border-rose-200/50 hover:border-rose-300/70',
        icon: 'bg-rose-500',
        title: 'text-rose-800',
        count: 'text-rose-700',
        text: 'text-rose-800/80'
      },
      culture: {
        background: 'bg-gradient-to-br from-purple-50 to-purple-100/50 hover:from-purple-100 hover:to-purple-200/50',
        border: 'border border-purple-200/50 hover:border-purple-300/70',
        icon: 'bg-purple-500',
        title: 'text-purple-800',
        count: 'text-purple-700',
        text: 'text-purple-800/80'
      },
      technology: {
        background: 'bg-gradient-to-br from-indigo-50 to-indigo-100/50 hover:from-indigo-100 hover:to-indigo-200/50',
        border: 'border border-indigo-200/50 hover:border-indigo-300/70',
        icon: 'bg-indigo-500',
        title: 'text-indigo-800',
        count: 'text-indigo-700',
        text: 'text-indigo-800/80'
      }
    }
  };