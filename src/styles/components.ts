// É Divino Design System - Custom Navy Blue (#03244d)
// Mobile-First Optimized with specific brand navy color

// Mobile touch utilities for inline styles
export const mobileStyles = {
  // Remove webkit tap highlight and improve touch experience
  noTapHighlight: {
    WebkitTapHighlightColor: 'transparent',
    outline: 'none',
    userSelect: 'none' as const
  }
};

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
        navy: 'bg-navy text-white',
        metric: 'bg-white border-2 border-navy/10 shadow-sm', // Better contrast for metric cards
        highlighted: 'bg-navy/5 border border-navy/15' // Highlighted card variant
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
      impact: 'min-h-[44px] px-6 py-3 bg-impact-500 text-white rounded-xl font-medium hover:bg-impact-600 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impact-400 focus:ring-offset-2 touch-manipulation text-sm sm:text-base',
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
    
    // Status badges - Updated for better contrast and readability
    badge: {
      base: 'inline-flex items-center px-3 py-2 rounded-full text-sm font-medium min-h-[32px]',
      success: 'bg-green-100 text-green-800 border border-green-200', // Better contrast with border
      warning: 'bg-amber-100 text-amber-800 border border-amber-200',
      error: 'bg-red-100 text-red-800 border border-red-200',
      info: 'bg-blue-100 text-blue-800 border border-blue-200',
      primary: 'bg-navy/15 text-navy border border-navy/20', // Increased opacity for better contrast
      secondary: 'bg-gray-200 text-gray-800 border border-gray-300', // Darker for better contrast
      impact: 'bg-impact-100 text-impact-800 border border-impact-200' // New impact badge
    },
    
    // Investment status with standard green accents
    investmentStatus: {
      active: 'bg-green-100 text-green-800 border border-green-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      completed: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      pending: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      cancelled: 'bg-red-100 text-red-800 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Moderation status with standard green for approvals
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
    
    // Progress indicators - Custom Navy system
    progress: {
      bar: 'w-full h-3 bg-navy/10 rounded-full overflow-hidden',
      fill: 'h-full bg-navy rounded-full transition-all duration-300',
      fillPrimary: 'h-full bg-navy-600 rounded-full transition-all duration-300',
      fillSuccess: 'h-full bg-green-500 rounded-full transition-all duration-300',
      fillImpact: 'h-full bg-impact-500 rounded-full transition-all duration-300',
      text: 'text-sm font-medium text-navy'
    },
    
    // Impact Score Bar - Complete progress bar system
    impactScore: {
      // Container styles for different sizes
      container: {
        sm: 'h-2',
        md: 'h-3', 
        lg: 'h-4'
      },
      
      // Background track - shows full 0-100 range
      track: 'flex-1 bg-gray-200 rounded-full overflow-hidden relative',
      
      // Progress bar background (full width background)
      bar: {
        sm: 'w-full h-2 bg-gray-200 rounded-full overflow-hidden relative',
        md: 'w-full h-3 bg-gray-200 rounded-full overflow-hidden relative',
        lg: 'w-full h-4 bg-gray-200 rounded-full overflow-hidden relative'
      },
      
      // Score-based fill colors (overlays on track)
      fill: {
        excellent: 'h-full bg-impact-500 rounded-full transition-all duration-300', // 81-100: Vibrant impact green
        good: 'h-full bg-green-500 rounded-full transition-all duration-300',       // 61-80: Standard green
        medium: 'h-full bg-amber-500 rounded-full transition-all duration-300',     // 31-60: Amber/orange
        low: 'h-full bg-red-500 rounded-full transition-all duration-300'           // 0-30: Red
      },
      
      // Score-based text colors  
      text: {
        excellent: 'text-impact-700',
        good: 'text-green-700',
        medium: 'text-amber-700',
        low: 'text-red-700'
      },
      
      // Text sizing
      textSize: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base'
      },
      
      // Label styling
      label: 'font-medium text-navy-700',
      
      // Layout spacing
      spacing: {
        sm: 'gap-2',
        md: 'gap-3',
        lg: 'gap-4'
      }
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

    // Modal/Dialog System
    modal: {
      // Backdrop/Overlay
      backdrop: 'fixed inset-0 z-[9999] overflow-y-auto bg-navy/50 backdrop-blur-sm',
      
      // Container
      container: 'flex items-center justify-center min-h-screen p-4 sm:p-6',
      
      // Modal base
      base: 'relative bg-white rounded-2xl shadow-2xl w-full overflow-hidden',
      
      // Size variants
      sizes: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl'
      },
      
      // Header styles
      header: {
        base: 'border-b px-6 py-6',
        success: 'border-green-200 bg-green-50',
        warning: 'border-amber-200 bg-amber-50',
        error: 'border-red-200 bg-red-50',
        info: 'border-blue-200 bg-blue-50',
        confirm: 'border-navy/20 bg-navy/5',
        default: 'border-navy/20 bg-white'
      },
      
      // Title colors
      title: {
        success: 'text-green-900',
        warning: 'text-amber-900',
        error: 'text-red-900',
        info: 'text-blue-900',
        confirm: 'text-navy',
        default: 'text-navy'
      },
      
      // Content area
      content: 'px-6 py-6',
      
      // Actions/Footer
      actions: 'px-6 pb-6',
      actionGroup: 'flex flex-col sm:flex-row gap-3 sm:justify-end',
      
      // Close button
      closeButton: 'flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-lg transition-colors',
      
      // Icon container
      iconContainer: 'mt-0.5',
      
      // Responsive actions
      action: 'w-full sm:w-auto flex-shrink-0'
    },

    // Mobile Touch & Interaction Utilities
    touch: {
      // Remove mobile tap highlights and improve touch experience
      noHighlight: 'select-none outline-none',
      // Base interactive element with proper touch sizing
      interactive: 'min-h-[44px] touch-manipulation select-none outline-none',
      // Mobile menu button specifically
      menuButton: 'p-2 rounded-lg hover:bg-gray-100 transition-colors relative z-50 select-none outline-none touch-manipulation'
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
    
    // Dashboard - Custom Navy Backgrounds with impact accents
    dashboard: {
      grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6',
      statCard: 'bg-white rounded-2xl shadow-md border border-navy/20 p-4 sm:p-6',
      statCardImpact: 'bg-white rounded-2xl shadow-md border border-impact-200 p-4 sm:p-6', // Impact-focused stat cards
      statIcon: 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4',
      statIconImpact: 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-impact-500 text-white flex items-center justify-center mb-3 sm:mb-4',
      statValue: 'text-2xl sm:text-3xl font-bold text-navy mb-2',
      statValueImpact: 'text-2xl sm:text-3xl font-bold text-impact-600 mb-2',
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

    // Project Categories - Monochromatic Custom Navy Theme with fixed title alignment
    categories: {
      card: {
        base: 'group h-full flex flex-col transition-all duration-300 hover:scale-105 cursor-pointer',
        header: 'flex items-start gap-4 mb-4 min-h-[4rem]', // Fixed minimum height for consistent alignment
        icon: 'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300',
        content: 'flex-1 min-w-0 flex flex-col justify-center', // Center content vertically within header
        title: 'mb-1 leading-tight text-sm font-semibold', // Consistent smaller size to prevent wrapping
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
        count: 'text-navy/80',
        text: 'text-navy/80'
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
    },

    // Video components - New video card system following design guidelines
    video: {
      // Video card container
      card: {
        base: 'bg-white rounded-2xl shadow-md border border-navy/20',
        interactive: 'hover:shadow-lg hover:border-navy/30 transition-all duration-200'
      },
      
      // Video embed containers
      embed: {
        youtube: 'aspect-video rounded-lg overflow-hidden bg-gray-100 shadow-sm',
        tiktok: 'aspect-[9/16] max-w-sm mx-auto rounded-lg overflow-hidden bg-gray-100 shadow-sm',
        fallback: 'aspect-video rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center shadow-sm'
      },
      
      // Platform badges
      platform: {
        youtube: 'bg-navy/15 text-navy border border-navy/20',
        tiktok: 'bg-gray-200 text-gray-800 border border-gray-300',
        default: 'bg-gray-200 text-gray-800 border border-gray-300'
      },
      
      // Video titles and metadata
      title: 'text-lg sm:text-xl md:text-2xl font-semibold text-navy/90 flex items-center gap-2',
      description: 'text-gray-600 leading-relaxed text-sm sm:text-base',
      metadata: {
        label: 'font-semibold mb-2 text-navy-700',
        link: 'inline-flex items-center gap-2 text-sm text-navy-600 hover:text-navy-800 transition-colors duration-200'
      },
      
      // Video icons and emojis
      icons: {
            youtube: '▶',
    tiktok: '♪',
    default: '▶',
    external: '↗'
      },
      
      // Responsive breakpoints for video embeds
      responsive: {
        mobile: 'w-full max-w-full',
        tablet: 'max-w-md mx-auto',
        desktop: 'max-w-lg mx-auto'
      }
    },

    // Navigation Components
    navigation: {
      // Navigation Header container
      header: {
        base: 'flex items-center justify-between mb-6',
        responsive: 'flex-col sm:flex-row gap-4 sm:gap-0',
        compact: 'mb-4'
      },
      
      // Navigation button group (left side)
      buttonGroup: {
        base: 'flex items-center',
        responsive: 'flex-wrap gap-2 sm:gap-4',
        stacked: 'flex-col space-y-2 space-x-0'
      },
      
      // Action button group (right side)
      actionGroup: {
        base: 'flex space-x-3',
        responsive: 'flex-wrap gap-2 sm:gap-3',
        stacked: 'flex-col space-y-2 space-x-0'
      },
      
      // Navigation buttons
      backButton: {
        base: 'flex items-center space-x-2 text-gray-600 hover:text-gray-900',
        hover: 'transition-colors duration-200'
      }
    }
}; 