// É Divino Design System - Updated with new divino-blue color scheme
// Mobile-First Optimized with new brand colors: divino-blue (#001b52), divino-cyan (#00bfb2)
// Aligned with Astro landing page design patterns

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
    // Cards - Clean white backgrounds for consistent design language
    card: {
      base: 'rounded-lg border transition-all duration-200',
      interactive: 'bg-white border-gray-200 shadow-sm hover:shadow-md cursor-pointer hover:shadow-lg hover:scale-[1.02] transform transition-all duration-200',
      elevated: 'bg-white border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-200',
      glass: 'bg-white border-gray-200 shadow-lg',
      darkGlass: 'bg-white border-gray-200 shadow-lg',
      padding: {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
      },
      variants: {
        default: 'bg-white border-gray-200 shadow-sm hover:shadow-md',
        accent: 'bg-white border-divino-cyan/20 shadow-sm hover:shadow-md',
        subtle: 'bg-white border-gray-100 shadow-sm hover:shadow-md',
        divino: 'bg-white border-divino-blue/20 shadow-sm hover:shadow-md',
        navy: 'bg-white border-navy/20 shadow-sm hover:shadow-md',
        success: 'bg-white border-green-200 shadow-sm hover:shadow-md',
        warning: 'bg-white border-yellow-200 shadow-sm hover:shadow-md',
        danger: 'bg-white border-red-200 shadow-sm hover:shadow-md',
        info: 'bg-white border-blue-200 shadow-sm hover:shadow-md',
        dark: 'bg-white border-gray-700 text-gray-900 shadow-sm hover:shadow-md',
        light: 'bg-white border-gray-100 shadow-sm hover:shadow-md',
        interactive: 'hover:bg-gray-50 hover:border-gray-300 cursor-pointer',
        stats: 'bg-white border-gray-200 shadow-sm hover:shadow-md',
        hero: 'bg-white border-divino-blue/30 shadow-lg hover:shadow-xl',
        feature: 'bg-white border-gray-200 shadow-md hover:shadow-lg hover:border-divino-blue/30 transition-all duration-300',
      },
    },

    // Touch utilities - Enhanced with more interaction patterns
    touch: {
      manipulation: 'touch-manipulation',
      none: 'touch-none',
      panX: 'touch-pan-x',
      panY: 'touch-pan-y',
      pinchZoom: 'touch-pinch-zoom',
      menuButton: 'p-3 rounded-lg hover:bg-divino-500/10 transition-colors duration-200 touch-manipulation',
      interactive: 'touch-manipulation cursor-pointer select-none',
      hover: 'touch-manipulation hover:scale-105 transition-transform duration-200'
    },

    // Checkbox specific styles
    checkbox: {
      base: 'rounded border transition-colors duration-200 focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed',
      sizes: {
        sm: 'w-4 h-4',
        md: 'w-5 h-5', 
        lg: 'w-6 h-6'
      },
      variants: {
        default: 'text-navy-600 focus:ring-navy-500 border-gray-300',
        divino: 'text-divino-600 focus:ring-divino-500 border-gray-300',
        navy: 'text-navy-600 focus:ring-navy-500 border-gray-300'
      }
    },

    // Layout utilities - Enhanced with responsive patterns
    container: 'w-full max-w-7xl mx-auto px-0 sm:px-6 lg:px-8',
    section: 'py-6 sm:py-8 lg:py-10',
    sectionHero: 'py-20 sm:py-28 lg:py-32', // For hero sections
    sectionCompact: 'py-4 sm:py-6',

    // Loading states - Enhanced with new animation patterns
    loading: {
      spinner: 'animate-spin rounded-full h-8 w-8 border-b-2 border-divino-500',
      skeleton: 'animate-pulse bg-divino-500/10 rounded',
      overlay: 'fixed inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-[9999] transition-all duration-300',
      container: 'flex items-center justify-center p-8',
      text: 'text-divino-500/70 text-sm mt-2',
      pageContainer: 'min-h-screen flex items-center justify-center bg-gray-50',
      card: 'bg-white rounded-2xl shadow-xl border border-divino-500/20 p-8 max-w-sm w-full mx-4',
      cardMinimal: 'bg-white rounded-xl shadow-lg border border-divino-500/20 p-6',
      dots: 'flex items-center justify-center space-x-1',
      dot: 'w-2 h-2 bg-divino-500/40 rounded-full animate-bounce',
      message: 'text-divino-500/80 text-base font-medium text-center',
      brand: 'flex items-center space-x-3 mb-2',
      brandIcon: 'w-8 h-8 rounded-full bg-divino-500 flex items-center justify-center',
      brandText: 'text-xl font-bold text-divino-500'
    },

    // Skeleton Loading - Comprehensive patterns for loading states
    skeleton: {
      // Base skeleton styles
      base: 'bg-gray-200 animate-shimmer relative overflow-hidden',
      container: 'space-y-2',
      
      // Skeleton variants
      text: 'h-4 bg-gray-200 rounded-sm animate-shimmer',
      title: 'h-6 bg-gray-200 rounded-sm animate-shimmer',
      subtitle: 'h-5 bg-gray-200 rounded-sm animate-shimmer',
      paragraph: 'h-4 bg-gray-200 rounded-sm animate-shimmer',
      
      // Shape variants
      rectangular: 'bg-gray-200 rounded-md animate-shimmer',
      rounded: 'bg-gray-200 rounded-lg animate-shimmer',
      circular: 'bg-gray-200 rounded-full animate-shimmer aspect-square',
      
      // Size variants
      xs: 'h-3',
      sm: 'h-4',
      md: 'h-5',
      lg: 'h-6',
      xl: 'h-8',
      
      // Animation variants
      pulse: 'animate-pulse',
      shimmer: 'animate-shimmer',
      wave: 'animate-wave',
      
      // Common patterns
      avatar: 'w-12 h-12 bg-gray-200 rounded-full animate-shimmer',
      avatarLarge: 'w-16 h-16 bg-gray-200 rounded-full animate-shimmer',
      button: 'h-10 bg-gray-200 rounded-lg animate-shimmer',
      buttonLarge: 'h-12 bg-gray-200 rounded-lg animate-shimmer',
      
      // Card patterns
      card: 'bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-pulse',
      cardHeader: 'flex items-center space-x-4 mb-4',
      cardTitle: 'h-6 bg-gray-200 rounded animate-shimmer flex-1',
      cardSubtitle: 'h-4 bg-gray-200 rounded animate-shimmer flex-1 mt-2',
      cardContent: 'space-y-3 mt-4',
      cardLine: 'h-4 bg-gray-200 rounded animate-shimmer',
      cardLineShort: 'h-4 bg-gray-200 rounded animate-shimmer w-3/4',
      
      // Form patterns
      input: 'h-12 bg-gray-200 rounded-lg animate-shimmer',
      inputGroup: 'space-y-4',
      label: 'h-4 bg-gray-200 rounded animate-shimmer w-24 mb-2',
      
      // List patterns
      listItem: 'flex items-center space-x-4 p-4 bg-white rounded-lg border border-gray-200 animate-pulse',
      listItemContent: 'flex-1 space-y-2',
      listItemTitle: 'h-5 bg-gray-200 rounded animate-shimmer',
      listItemSubtitle: 'h-4 bg-gray-200 rounded animate-shimmer w-3/4',
      
      // Table patterns
      table: 'bg-white rounded-lg border border-gray-200 animate-pulse',
      tableHeader: 'bg-gray-50 px-6 py-4 border-b border-gray-200',
      tableHeaderCell: 'h-4 bg-gray-200 rounded animate-shimmer',
      tableRow: 'px-6 py-4 border-b border-gray-200 last:border-0',
      tableCell: 'h-4 bg-gray-200 rounded animate-shimmer',
      
      // Dashboard patterns
      metric: 'bg-white rounded-lg p-6 shadow-sm border border-gray-200 animate-pulse',
      metricTitle: 'h-4 bg-gray-200 rounded animate-shimmer w-24 mb-3',
      metricValue: 'h-8 bg-gray-200 rounded animate-shimmer w-16',
      
      // Navigation patterns
      navItem: 'h-10 bg-gray-200 rounded-lg animate-shimmer',
      navItemMobile: 'h-12 bg-gray-200 rounded-lg animate-shimmer',
      
      // Content patterns
      contentBlock: 'space-y-4',
      contentTitle: 'h-6 bg-gray-200 rounded animate-shimmer w-3/4',
      contentParagraph: 'space-y-2',
      contentLine: 'h-4 bg-gray-200 rounded animate-shimmer',
      contentLineShort: 'h-4 bg-gray-200 rounded animate-shimmer w-5/6',
      
      // Image patterns
      image: 'bg-gray-200 rounded-lg animate-shimmer',
      imageSquare: 'bg-gray-200 rounded-lg animate-shimmer aspect-square',
      imageWide: 'bg-gray-200 rounded-lg animate-shimmer aspect-video',
      
      // Project specific patterns
      projectCard: 'bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-pulse space-y-4',
      projectHeader: 'flex items-start space-x-4',
      projectTitle: 'h-6 bg-gray-200 rounded animate-shimmer flex-1',
      projectBadge: 'h-6 bg-gray-200 rounded-full animate-shimmer w-20',
      projectDescription: 'space-y-2 mt-4',
      projectMetrics: 'flex items-center space-x-4 mt-4',
      projectMetric: 'h-4 bg-gray-200 rounded animate-shimmer w-16',
      
      // Modal patterns
      modal: 'bg-white rounded-xl p-6 shadow-xl border border-gray-200 animate-pulse',
      modalHeader: 'flex items-center justify-between pb-4 border-b border-gray-200',
      modalTitle: 'h-6 bg-gray-200 rounded animate-shimmer flex-1',
      modalContent: 'py-4 space-y-4',
      modalFooter: 'flex items-center justify-end space-x-3 pt-4 border-t border-gray-200',
      
      // Responsive patterns
      mobileOnly: 'block sm:hidden',
      tabletUp: 'hidden sm:block',
      desktopUp: 'hidden lg:block',
      
      // Special states
      loading: 'pointer-events-none select-none',
      error: 'bg-red-100 animate-pulse',
      success: 'bg-green-100 animate-pulse'
    },

    // Micro-Interactions - Enhanced feedback patterns for user interactions
    microInteractions: {
      // Button interactions
      buttonClick: 'active:scale-95 transition-transform duration-100',
      buttonHover: 'hover:scale-[1.02] transition-all duration-200',
      buttonFocus: 'focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2 transition-all duration-200',
      buttonPulse: 'animate-pulse-once hover:animate-none',
      buttonGlow: 'hover:shadow-lg hover:shadow-divino-500/25 transition-all duration-300',
      buttonBounce: 'hover:animate-bounce-once transition-all duration-200',
      buttonSuccess: 'animate-button-success bg-green-600',
      buttonError: 'animate-button-error bg-red-600',
      
      // Card interactions
      cardHover: 'hover:scale-[1.02] hover:shadow-lg hover:border-divino-500/30 transition-all duration-200',
      cardClick: 'active:scale-[0.98] transition-transform duration-100',
      cardFloat: 'hover:-translate-y-1 hover:shadow-xl transition-all duration-300',
      cardGlow: 'hover:shadow-xl hover:shadow-divino-500/20 transition-all duration-300',
      cardTilt: 'hover:rotate-1 transition-transform duration-200',
      cardFlip: 'hover:animate-card-flip-y transition-all duration-500',
      cardPulse: 'hover:animate-pulse-subtle transition-all duration-200',
      cardExpandable: 'cursor-pointer hover:shadow-lg transition-all duration-300',
      
      // Icon interactions
      iconSpin: 'hover:animate-spin-once transition-transform duration-500',
      iconBounce: 'hover:animate-bounce-in-place transition-all duration-400',
      iconFloat: 'hover:-translate-y-0.5 transition-transform duration-200',
      iconGlow: 'hover:text-divino-500 hover:drop-shadow-lg transition-all duration-200',
      iconScale: 'hover:scale-110 active:scale-95 transition-transform duration-200',
      iconRotate: 'hover:rotate-12 transition-transform duration-200',
      iconPulse: 'hover:animate-pulse-once transition-all duration-200',
      iconShake: 'hover:animate-shake-subtle transition-all duration-200',
      
      // Text interactions
      textHighlight: 'hover:bg-divino-500/10 hover:text-divino-600 transition-all duration-200 rounded px-1',
      textGlow: 'hover:text-divino-500 hover:drop-shadow-sm transition-all duration-200',
      textScale: 'hover:scale-105 transition-transform duration-200',
      textUnderline: 'hover:underline hover:decoration-divino-500 hover:decoration-2 transition-all duration-200',
      textFade: 'hover:opacity-70 transition-opacity duration-200',
      textBright: 'hover:text-divino-600 hover:font-semibold transition-all duration-200',
      textSlide: 'hover:translate-x-1 transition-transform duration-200',
      
      // Border interactions
      borderGlow: 'hover:border-divino-500/50 hover:shadow-lg hover:shadow-divino-500/20 transition-all duration-300',
      borderPulse: 'hover:border-divino-500 hover:animate-pulse-once transition-all duration-200',
      borderScale: 'hover:border-2 hover:border-divino-500 transition-all duration-200',
      borderSlide: 'relative hover:border-divino-500 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-divino-500 hover:after:w-full after:transition-all after:duration-300',
      borderRipple: 'relative overflow-hidden hover:border-divino-500 after:absolute after:top-1/2 after:left-1/2 after:w-0 after:h-0 after:bg-divino-500/20 after:rounded-full hover:after:w-full hover:after:h-full after:-translate-x-1/2 after:-translate-y-1/2 after:transition-all after:duration-500',
      
      // Input interactions
      inputFocus: 'focus:border-divino-500 focus:ring-2 focus:ring-divino-500/20 transition-all duration-200',
      inputError: 'border-red-300 focus:border-red-500 focus:ring-red-500/20 animate-shake-subtle',
      inputSuccess: 'border-green-300 focus:border-green-500 focus:ring-green-500/20',
      inputGlow: 'focus:shadow-lg focus:shadow-divino-500/10 transition-all duration-200',
      inputFloat: 'focus:-translate-y-0.5 transition-transform duration-200',
      
      // Loading interactions
      loadingPulse: 'animate-pulse-subtle',
      loadingBounce: 'animate-bounce-subtle',
      loadingSpin: 'animate-spin-slow',
      loadingFloat: 'animate-floating',
      loadingGlow: 'animate-pulse-glow',
      
      // Navigation interactions
      navHover: 'hover:bg-divino-500/10 hover:text-divino-600 transition-all duration-200',
      navActive: 'bg-divino-500/15 text-divino-600 border-r-2 border-divino-500',
      navSlide: 'hover:translate-x-1 transition-transform duration-200',
      navGlow: 'hover:shadow-md hover:shadow-divino-500/20 transition-all duration-200',
      
      // Form interactions
      formFieldHover: 'hover:border-divino-500/40 transition-all duration-200',
      formFieldFocus: 'focus-within:border-divino-500 focus-within:ring-2 focus-within:ring-divino-500/20 transition-all duration-200',
      formFieldError: 'border-red-300 focus-within:border-red-500 focus-within:ring-red-500/20',
      formFieldSuccess: 'border-green-300 focus-within:border-green-500 focus-within:ring-green-500/20',
      
      // Modal interactions
      modalBackdrop: 'animate-modal-backdrop-in',
      modalContent: 'animate-modal-content-in',
      modalSlideUp: 'animate-modal-slide-up',
      modalFadeIn: 'animate-fadeIn',
      modalScale: 'animate-scaleIn',
      
      // Toast interactions
      toastSlideIn: 'animate-toast-slide-in-right',
      toastSlideOut: 'animate-toast-slide-out-right',
      toastFadeIn: 'animate-toast-fade-in',
      toastFadeOut: 'animate-toast-fade-out',
      
      // List interactions
      listItemHover: 'hover:bg-divino-500/5 hover:border-divino-500/20 transition-all duration-200',
      listItemClick: 'active:scale-[0.99] transition-transform duration-100',
      listItemSlide: 'hover:translate-x-2 transition-transform duration-200',
      listItemGlow: 'hover:shadow-md hover:shadow-divino-500/10 transition-all duration-200',
      
      // Progress interactions
      progressPulse: 'animate-pulse-subtle',
      progressGlow: 'animate-pulse-glow',
      progressSlide: 'animate-progress',
      
      // Tab interactions
      tabHover: 'hover:bg-divino-500/10 hover:text-divino-600 transition-all duration-200',
      tabActive: 'bg-divino-500 text-white shadow-md',
      tabSlide: 'relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-divino-500 hover:after:w-full after:transition-all after:duration-300',
      
      // Badge interactions
      badgeHover: 'hover:scale-105 transition-transform duration-200',
      badgeGlow: 'hover:shadow-lg transition-all duration-200',
      badgePulse: 'animate-pulse-once',
      
      // Image interactions
      imageHover: 'hover:scale-105 transition-transform duration-300',
      imageZoom: 'hover:scale-110 transition-transform duration-500',
      imageFloat: 'hover:-translate-y-1 transition-transform duration-200',
      imageGlow: 'hover:shadow-xl transition-all duration-300',
      
      // Dropdown interactions
      dropdownSlide: 'animate-dropdown-slide-down',
      dropdownFade: 'animate-dropdown-in',
      dropdownScale: 'animate-dropdown-scale-in',
      
      // Tooltip interactions
      tooltipFade: 'animate-fadeIn',
      tooltipSlide: 'animate-slideUp',
      tooltipScale: 'animate-scaleIn',
      
      // Responsive interactions
      mobileTouch: 'active:scale-95 transition-transform duration-100',
      mobileHover: 'md:hover:scale-[1.02] transition-transform duration-200',
      desktopOnly: 'hidden md:block',
      mobileOnly: 'block md:hidden',
      
      // State transitions
      stateSuccess: 'animate-fadeIn text-green-600',
      stateError: 'animate-shake-subtle text-red-600',
      stateWarning: 'animate-pulse-once text-amber-600',
      stateInfo: 'animate-slideUp text-blue-600',
      stateLoading: 'animate-pulse-subtle text-gray-500',
      
      // Complex interactions
      morphing: 'hover:rounded-2xl hover:scale-105 transition-all duration-300',
      rippleEffect: 'relative overflow-hidden after:absolute after:top-1/2 after:left-1/2 after:w-0 after:h-0 after:bg-white/30 after:rounded-full active:after:w-32 active:after:h-32 after:-translate-x-1/2 after:-translate-y-1/2 after:transition-all after:duration-500',
      magneticHover: 'hover:translate-x-1 hover:-translate-y-0.5 transition-transform duration-200',
      parallaxFloat: 'transform-gpu hover:translate-z-0 hover:-translate-y-2 transition-transform duration-300',
      
      // Accessibility
      focusVisible: 'focus-visible:ring-2 focus-visible:ring-divino-500/50 focus-visible:ring-offset-2',
      reducedMotion: 'motion-reduce:transition-none motion-reduce:animate-none',
      highContrast: 'contrast-more:border-2 contrast-more:border-black',
      
      // Performance optimized
      willChange: 'will-change-transform',
      gpu: 'transform-gpu',
      contain: 'contain-layout contain-style'
    },

    // Progress Indicators - Various progress and loading patterns
    progressIndicators: {
      // Progress Bar Base
      barContainer: 'w-full bg-gray-200 rounded-full h-2.5 overflow-hidden',
      barFill: 'h-full bg-divino-500 transition-all duration-300 ease-out',
      barAnimated: 'animate-progress-fill',
      barGlow: 'shadow-lg shadow-divino-500/30',
      barStriped: 'bg-gradient-to-r from-divino-500 to-divino-600 bg-striped animate-progress-stripes',
      barPulse: 'animate-pulse-glow',
      
      // Progress Bar Sizes
      barTiny: 'h-1',
      barSmall: 'h-2',
      barMedium: 'h-2.5',
      barLarge: 'h-3',
      barXLarge: 'h-4',
      
      // Progress Bar Variants
      barSuccess: 'bg-green-500',
      barWarning: 'bg-yellow-500',
      barError: 'bg-red-500',
      barInfo: 'bg-blue-500',
      barSecondary: 'bg-gray-500',
      barGradient: 'bg-gradient-to-r from-divino-500 to-cyan-accent-500',
      
      // Circular Progress
      circularContainer: 'relative inline-flex items-center justify-center',
      circularSvg: 'transform -rotate-90',
      circularBackground: 'text-gray-200',
      circularFill: 'text-divino-500 transition-all duration-300 ease-out',
      circularGlow: 'filter drop-shadow-lg drop-shadow-divino-500/30',
      circularAnimated: 'animate-progress-circle',
      
      // Circular Progress Sizes
      circularTiny: 'w-6 h-6',
      circularSmall: 'w-8 h-8',
      circularMedium: 'w-12 h-12',
      circularLarge: 'w-16 h-16',
      circularXLarge: 'w-20 h-20',
      
      // Step Progress
      stepContainer: 'flex items-center',
      stepItem: 'flex items-center relative',
      stepNumber: 'flex items-center justify-center w-8 h-8 rounded-full border-2 text-sm font-semibold transition-all duration-200',
      stepLabel: 'ml-2 text-sm font-medium transition-all duration-200',
      stepConnector: 'flex-1 h-0.5 mx-4 transition-all duration-200',
      
      // Step States
      stepPending: 'border-gray-300 bg-white text-gray-500',
      stepCurrent: 'border-divino-500 bg-divino-500 text-white',
      stepCompleted: 'border-green-500 bg-green-500 text-white',
      stepError: 'border-red-500 bg-red-500 text-white',
      stepSkipped: 'border-gray-300 bg-gray-100 text-gray-400',
      
      // Step Labels
      stepLabelPending: 'text-gray-500',
      stepLabelCurrent: 'text-divino-500 font-semibold',
      stepLabelCompleted: 'text-green-600',
      stepLabelError: 'text-red-600',
      stepLabelSkipped: 'text-gray-400',
      
      // Step Connectors
      stepConnectorPending: 'bg-gray-200',
      stepConnectorCompleted: 'bg-green-500',
      stepConnectorError: 'bg-red-500',
      stepConnectorCurrent: 'bg-divino-500',
      
      // Vertical Steps
      verticalStepContainer: 'flex flex-col',
      verticalStepItem: 'flex mb-8 last:mb-0',
      verticalStepContent: 'flex-1 ml-4',
      verticalStepTitle: 'text-lg font-semibold mb-1',
      verticalStepDescription: 'text-sm text-gray-600 mb-2',
      verticalStepConnector: 'w-0.5 h-8 ml-4 mt-2',
      
      // Loading Spinners
      spinnerContainer: 'inline-block relative',
      spinnerSvg: 'animate-spin',
      spinnerCircle: 'opacity-25',
      spinnerPath: 'opacity-75',
      spinnerGlow: 'filter drop-shadow-lg',
      
      // Loading Dots
      dotsContainer: 'flex space-x-2',
      dot: 'w-2 h-2 bg-divino-500 rounded-full',
      dotAnimated: 'animate-bounce',
      dotDelay1: 'animation-delay-100',
      dotDelay2: 'animation-delay-200',
      dotDelay3: 'animation-delay-300',
      
      // Loading Bars
      loadingBarContainer: 'w-full h-1 bg-gray-200 rounded-full overflow-hidden',
      loadingBar: 'h-full bg-divino-500 animate-loading-bar',
      loadingBarIndeterminate: 'animate-loading-bar-indeterminate',
      
      // Progress Text
      progressText: 'text-sm font-medium text-gray-700',
      progressTextLarge: 'text-base font-semibold text-gray-800',
      progressTextSmall: 'text-xs font-medium text-gray-600',
      progressTextSuccess: 'text-green-600',
      progressTextError: 'text-red-600',
      progressTextWarning: 'text-yellow-600',
      
      // Progress Labels
      progressLabel: 'block text-sm font-medium text-gray-700 mb-2',
      progressLabelInline: 'inline-block text-sm font-medium text-gray-700 mr-2',
      progressValue: 'text-sm font-semibold text-divino-500',
      progressPercentage: 'text-xs text-gray-500',
      
      // Multi-step Progress
      multiStepContainer: 'w-full mb-8',
      multiStepHeader: 'flex justify-between items-center mb-4',
      multiStepTitle: 'text-lg font-semibold text-gray-800',
      multiStepProgress: 'text-sm text-gray-600',
      multiStepBar: 'w-full bg-gray-200 rounded-full h-2 mb-6',
      multiStepFill: 'h-full bg-divino-500 rounded-full transition-all duration-500',
      multiStepSteps: 'flex justify-between',
      multiStepStep: 'flex flex-col items-center',
      multiStepStepNumber: 'flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold mb-2',
      multiStepStepLabel: 'text-xs text-center max-w-16',
      
      // Upload Progress
      uploadContainer: 'w-full p-4 bg-gray-50 rounded-lg border border-gray-200',
      uploadHeader: 'flex justify-between items-center mb-2',
      uploadFilename: 'text-sm font-medium text-gray-700 truncate',
      uploadSize: 'text-xs text-gray-500',
      uploadProgress: 'w-full bg-gray-200 rounded-full h-2 mb-2',
      uploadFill: 'h-full bg-divino-500 rounded-full transition-all duration-300',
      uploadStatus: 'text-xs text-gray-600',
      uploadComplete: 'text-green-600',
      uploadError: 'text-red-600',
      
      // Skeleton Progress
      skeletonProgress: 'animate-pulse bg-gray-300 rounded-full',
      skeletonText: 'animate-pulse bg-gray-300 rounded h-4 w-16',
      skeletonLabel: 'animate-pulse bg-gray-300 rounded h-4 w-24 mb-2',
      
      // Interactive Progress
      interactiveContainer: 'cursor-pointer hover:bg-gray-50 transition-colors duration-200',
      interactiveProgress: 'hover:shadow-lg transition-shadow duration-200',
      interactiveLabel: 'hover:text-divino-600 transition-colors duration-200',
      
      // Responsive Progress
      responsiveContainer: 'w-full',
      responsiveText: 'text-sm md:text-base',
      responsiveProgress: 'h-2 md:h-3',
      responsiveLabel: 'text-xs md:text-sm',
      
      // Animated Progress
      animatedContainer: 'overflow-hidden',
      animatedFill: 'animate-progress-fill-smooth',
      animatedGlow: 'animate-progress-glow',
      animatedPulse: 'animate-progress-pulse',
      animatedShimmer: 'animate-progress-shimmer',
      
      // Progress with Icons
      iconContainer: 'flex items-center',
      iconProgress: 'flex-1 mx-3',
      iconStart: 'w-5 h-5 text-gray-400',
      iconEnd: 'w-5 h-5 text-divino-500',
      iconCompleted: 'w-5 h-5 text-green-500',
      
      // Milestone Progress
      milestoneContainer: 'relative',
      milestoneTrack: 'absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 transform -translate-y-1/2',
      milestoneProgress: 'absolute top-1/2 left-0 h-0.5 bg-divino-500 transform -translate-y-1/2 transition-all duration-500',
      milestonePoints: 'relative flex justify-between',
      milestonePoint: 'flex flex-col items-center',
      milestoneMarker: 'w-4 h-4 rounded-full border-2 bg-white transition-all duration-200',
      milestoneLabel: 'mt-2 text-xs text-center max-w-16',
      milestoneDate: 'text-xs text-gray-500 mt-1',
      
      // Milestone States
      milestoneCompleted: 'border-green-500 bg-green-500',
      milestoneCurrent: 'border-divino-500 bg-divino-500',
      milestonePending: 'border-gray-300 bg-white',
      milestoneOverdue: 'border-red-500 bg-red-500',
      
      // Performance Optimizations
      willChangeProgress: 'will-change-width',
      gpuAccelerated: 'transform-gpu',
      containProgress: 'contain-layout contain-style',
      
      // Accessibility
      srOnly: 'sr-only',
      ariaLabel: 'aria-label',
      ariaValuenow: 'aria-valuenow',
      ariaValuemin: 'aria-valuemin',
      ariaValuemax: 'aria-valuemax',
      
      // Theme Variants
      darkMode: 'dark:bg-gray-700 dark:text-white',
      lightMode: 'bg-white text-gray-900',
      highContrast: 'contrast-more:border-2 contrast-more:border-black',
      
      // Motion Preferences
      reduceMotion: 'motion-reduce:animate-none motion-reduce:transition-none',
      
      // Custom Easing
      easeIn: 'transition-timing-function: cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'transition-timing-function: cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1)',
      
      // Focus States
      focusVisible: 'focus-visible:ring-2 focus-visible:ring-divino-500/50 focus-visible:ring-offset-2',
      focusWithin: 'focus-within:ring-2 focus-within:ring-divino-500/50',
      
      // Hover States
      hoverProgress: 'hover:shadow-md hover:shadow-divino-500/20 transition-shadow duration-200',
      hoverScale: 'hover:scale-105 transition-transform duration-200',
      hoverGlow: 'hover:shadow-lg hover:shadow-divino-500/30 transition-shadow duration-200',
    },

    // Touch Optimization - Mobile-first touch target patterns for better usability
    touchOptimization: {
      // Touch Target Sizes - Meeting accessibility guidelines
      touchMinimum: 'min-h-[44px] min-w-[44px]', // iOS minimum (44pt)
      touchAndroid: 'min-h-[48px] min-w-[48px]', // Android minimum (48dp)
      touchComfortable: 'min-h-[56px] min-w-[56px]', // Comfortable size
      touchLarge: 'min-h-[64px] min-w-[64px]', // Large size
      touchXLarge: 'min-h-[72px] min-w-[72px]', // Extra large size
      touchAccessible: 'min-h-[48px] min-w-[48px]', // WCAG AA compliant
      
      // Touch Padding - Internal spacing for better target area
      touchPaddingMin: 'p-2', // 8px minimum
      touchPaddingSmall: 'p-3', // 12px comfortable
      touchPaddingMedium: 'p-4', // 16px standard
      touchPaddingLarge: 'p-5', // 20px generous
      touchPaddingXL: 'p-6', // 24px spacious
      
      // Touch Margins - External spacing between touch targets
      touchMarginMin: 'm-1', // 4px minimum
      touchMarginSmall: 'm-2', // 8px standard
      touchMarginMedium: 'm-3', // 12px comfortable
      touchMarginLarge: 'm-4', // 16px generous
      touchMarginXL: 'm-6', // 24px spacious
      
      // Touch Spacing - Between adjacent touch elements
      touchSpacingTight: 'space-x-1 space-y-1', // 4px for dense interfaces
      touchSpacingNormal: 'space-x-2 space-y-2', // 8px standard
      touchSpacingComfortable: 'space-x-3 space-y-3', // 12px comfortable
      touchSpacingGenerous: 'space-x-4 space-y-4', // 16px generous
      touchSpacingSpacious: 'space-x-6 space-y-6', // 24px spacious
      
      // Button Touch Targets
      buttonTouchSmall: 'min-h-[40px] px-3 py-2', // Small but accessible
      buttonTouchMedium: 'min-h-[44px] px-4 py-2.5', // Standard size
      buttonTouchLarge: 'min-h-[48px] px-5 py-3', // Large and comfortable
      buttonTouchXL: 'min-h-[56px] px-6 py-3.5', // Extra large
      buttonTouchAccessible: 'min-h-[48px] px-4 py-3', // WCAG compliant
      
      // Icon Touch Targets
      iconTouchSmall: 'w-10 h-10 p-2', // 40px with 32px icon
      iconTouchMedium: 'w-11 h-11 p-2.5', // 44px with 24px icon
      iconTouchLarge: 'w-12 h-12 p-3', // 48px with 24px icon
      iconTouchXL: 'w-14 h-14 p-3.5', // 56px with 28px icon
      iconTouchAccessible: 'w-12 h-12 p-3', // WCAG compliant
      
      // Link Touch Targets
      linkTouchInline: 'py-1 px-0.5', // Minimal padding for inline links
      linkTouchBlock: 'py-2 px-2', // Block links
      linkTouchCard: 'py-3 px-3', // Card-based links
      linkTouchNav: 'py-3 px-4', // Navigation links
      linkTouchAccessible: 'py-2 px-2 min-h-[44px]', // WCAG compliant
      
    // Form Element Touch Targets
    inputTouch: 'min-h-[44px] px-3 py-2', // Form inputs
    inputTouchLarge: 'min-h-[48px] px-4 py-3', // Large form inputs
    inputTouchAccessible: 'min-h-[48px] px-3 py-2', // WCAG compliant
    checkboxTouch: 'w-5 h-5 touch-manipulation', // Checkbox/radio
    checkboxTouchLarge: 'w-6 h-6 touch-manipulation', // Large checkbox
    switchTouch: 'w-11 h-6 touch-manipulation', // Toggle switch
    switchTouchLarge: 'w-14 h-7 touch-manipulation', // Large toggle
    
      
    // Mobile-Specific Touch Patterns
      mobileOnly: 'block md:hidden', // Mobile-only elements
      mobileTouch: 'touch-manipulation active:scale-95', // Mobile touch feedback
      mobileTap: 'cursor-pointer select-none touch-manipulation', // Tap interactions
      mobilePress: 'active:bg-gray-100 transition-colors duration-150', // Press feedback
      mobileHover: 'hover:bg-gray-50 md:hover:bg-gray-100', // Conditional hover
      
      // Tablet Touch Targets (larger than mobile, smaller than desktop)
      tabletTouch: 'md:min-h-[48px] md:min-w-[48px]', // Tablet-specific sizing
      tabletPadding: 'md:p-3', // Tablet padding
      tabletSpacing: 'md:space-x-3 md:space-y-3', // Tablet spacing
      
      // Desktop Touch Targets (for touch-enabled desktops)
      desktopTouch: 'lg:min-h-[40px] lg:min-w-[40px]', // Desktop can be smaller
      desktopPadding: 'lg:p-2', // Desktop padding
      desktopSpacing: 'lg:space-x-2 lg:space-y-2', // Desktop spacing
      
      // Gesture Areas
      gestureArea: 'min-h-[64px] min-w-[64px] touch-manipulation', // Swipe/gesture areas
      gestureSwipe: 'touch-pan-x', // Horizontal swipe
      gestureSwipeY: 'touch-pan-y', // Vertical swipe
      gesturePinch: 'touch-pinch-zoom', // Pinch/zoom gestures
      gestureNone: 'touch-none', // Disable touch gestures
      
      // Touch Feedback States
      touchFeedback: 'active:scale-95 transition-transform duration-100', // Visual feedback
      touchFeedbackSubtle: 'active:scale-98 transition-transform duration-100', // Subtle feedback
      touchFeedbackStrong: 'active:scale-90 transition-transform duration-100', // Strong feedback
      touchRipple: 'relative overflow-hidden active:after:animate-ripple', // Ripple effect
      touchGlow: 'active:shadow-lg active:shadow-divino-500/25 transition-shadow duration-150', // Glow feedback
      
      // Touch States
      touchEnabled: 'cursor-pointer touch-manipulation', // Touch-enabled element
      touchDisabled: 'pointer-events-none opacity-50 cursor-not-allowed', // Disabled touch
      touchLoading: 'pointer-events-none opacity-75 cursor-wait', // Loading state
      touchActive: 'bg-divino-500/10 text-divino-600', // Active touch state
      touchPressed: 'bg-divino-500/20 text-divino-700', // Pressed state
      
      // Thumb-Friendly Zones (bottom and right edges for single-hand use)
      thumbZoneBottom: 'mb-safe-bottom pb-4', // Bottom thumb zone
      thumbZoneRight: 'mr-safe-right pr-4', // Right thumb zone
      thumbZoneCorner: 'mb-safe-bottom mr-safe-right pb-4 pr-4', // Corner zone
      thumbReach: 'max-w-sm', // Maximum single-thumb reach
      
      // Safe Areas (for notched/dynamic island devices)
      safeTop: 'pt-safe-top', // Top safe area
      safeBottom: 'pb-safe-bottom', // Bottom safe area
      safeLeft: 'pl-safe-left', // Left safe area
      safeRight: 'pr-safe-right', // Right safe area
      safeInset: 'p-safe', // All safe areas
      
      // Touch Accessibility
      touchA11y: 'focus-visible:ring-2 focus-visible:ring-divino-500/50 focus-visible:ring-offset-2', // Keyboard focus
      touchContrast: 'contrast-more:border-2 contrast-more:border-black', // High contrast
      touchMotion: 'motion-reduce:transition-none motion-reduce:transform-none', // Reduced motion
      touchScreen: 'sr-only', // Screen reader only
      
      // Touch Performance
      touchGPU: 'transform-gpu will-change-transform', // GPU acceleration
      touchContain: 'contain-layout contain-style', // Performance containment
      touchOptimize: 'backface-hidden transform-gpu', // Rendering optimization
      
      // Navigation Touch Patterns
      navTouch: 'min-h-[48px] flex items-center px-4 py-2', // Navigation items
      navTouchLarge: 'min-h-[56px] flex items-center px-5 py-3', // Large nav items
      tabTouch: 'min-h-[48px] min-w-[48px] flex items-center justify-center', // Tab buttons
      tabTouchLarge: 'min-h-[56px] min-w-[56px] flex items-center justify-center', // Large tabs
      breadcrumbTouch: 'min-h-[40px] px-2 py-1', // Breadcrumb links
      
      // Card Touch Patterns
      cardTouch: 'touch-manipulation active:scale-98 transition-transform duration-150', // Touchable cards
      cardTouchSubtle: 'touch-manipulation hover:scale-[1.02] active:scale-98 transition-transform duration-200', // Subtle card touch
      cardTouchButton: 'min-h-[48px] p-3 touch-manipulation', // Card as button
      
      // List Touch Patterns
      listItemTouch: 'min-h-[48px] px-4 py-2 touch-manipulation', // List items
      listItemTouchLarge: 'min-h-[56px] px-4 py-3 touch-manipulation', // Large list items
      listItemTouchDense: 'min-h-[40px] px-3 py-2 touch-manipulation', // Dense lists
      
      // Modal/Dialog Touch Patterns
      modalTouch: 'p-4 touch-manipulation', // Modal content
      dialogTouch: 'min-h-[48px] px-4 py-2', // Dialog buttons
      overlayTouch: 'touch-manipulation', // Overlay areas
      
      // Form Touch Patterns
      formTouch: 'space-y-4', // Form spacing
      fieldTouch: 'min-h-[48px] touch-manipulation', // Form fields
      labelTouch: 'cursor-pointer touch-manipulation', // Form labels
      errorTouch: 'min-h-[20px] text-sm', // Error messages
      
      // Responsive Touch Patterns
      responsiveTouch: 'min-h-[44px] md:min-h-[40px] lg:min-h-[36px]', // Responsive sizing
      responsivePadding: 'p-3 md:p-2 lg:p-1.5', // Responsive padding
      responsiveSpacing: 'space-y-3 md:space-y-2 lg:space-y-1.5', // Responsive spacing
      
      // Touch Layout Patterns
      touchGrid: 'grid gap-2 md:gap-1.5 lg:gap-1', // Touch-friendly grids
      touchFlex: 'flex gap-2 md:gap-1.5 lg:gap-1', // Touch-friendly flex
      touchStack: 'space-y-2 md:space-y-1.5 lg:space-y-1', // Touch-friendly stacks
      
      // Platform-Specific Touch Patterns
      iosTouch: 'min-h-[44px] min-w-[44px]', // iOS guidelines (44pt)
      androidTouch: 'min-h-[48px] min-w-[48px]', // Android guidelines (48dp)
      webTouch: 'min-h-[44px] min-w-[44px]', // Web guidelines (44px)
      
      // Touch Zones for Different Hand Positions
      oneHandTouch: 'max-w-sm', // Single-hand reachable
      twoHandTouch: 'max-w-md', // Two-hand reachable
      thumbOnlyTouch: 'max-w-xs', // Thumb-only reachable
      
      // Advanced Touch Patterns
      longPressTouch: 'touch-manipulation select-none', // Long press areas
      doubleTapTouch: 'touch-manipulation select-none', // Double tap areas
      dragTouch: 'touch-manipulation cursor-grab active:cursor-grabbing', // Draggable elements
      sortableTouch: 'touch-manipulation select-none cursor-grab', // Sortable items
      
      // Touch Debugging (for development)
      touchDebug: 'ring-2 ring-red-500 ring-opacity-50', // Visual debugging
      touchDebugSize: 'after:absolute after:inset-0 after:border-2 after:border-blue-500 after:pointer-events-none', // Size debugging
      touchDebugArea: 'relative after:absolute after:inset-0 after:bg-green-500 after:opacity-20 after:pointer-events-none', // Area debugging
    },

    // Responsive Patterns - Mobile-first responsive design patterns for all screen sizes
    responsive: {
      // Container Patterns - Responsive containers with proper max-widths and padding
      containerFluid: 'w-full px-4 sm:px-6 lg:px-8', // Full width with responsive padding
      containerFixed: 'w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', // Fixed max-width container
      containerTight: 'w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8', // Tighter max-width
      containerWide: 'w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8', // Wide container
      containerContent: 'w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8', // Content-focused width
      containerFull: 'w-full', // Full width, no padding
      containerScreen: 'min-h-screen w-full', // Full screen height
      containerSection: 'w-full py-8 sm:py-12 lg:py-16', // Section spacing
      
      // Grid Patterns - Responsive CSS Grid layouts
      gridAuto: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8', // Auto-responsive grid
      gridCards: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6', // Card grid (3 per row on desktop)
      gridList: 'grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6', // List grid
      gridFeatures: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8', // Feature grid
      gridTestimonials: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6', // Testimonial grid
      gridGallery: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4', // Gallery grid
      gridDashboard: 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6', // Dashboard grid
      gridStats: 'grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6', // Statistics grid
      gridTwoCol: 'grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8', // Two column layout
      gridThreeCol: 'grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6', // Three column layout
      gridFourCol: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6', // Four column layout
      gridSixCol: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4', // Six column layout
      
      // Flexbox Patterns - Responsive flexbox layouts
      flexStack: 'flex flex-col space-y-4 sm:space-y-6 lg:space-y-8', // Vertical stack
      flexRow: 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6', // Responsive row
      flexWrap: 'flex flex-wrap gap-2 sm:gap-4', // Wrapping flex
      flexCenter: 'flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6', // Centered flex
      flexBetween: 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0', // Space between
      flexAround: 'flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-0', // Space around
      flexEvenly: 'flex flex-col sm:flex-row items-center justify-evenly gap-4 sm:gap-0', // Space evenly
      flexReverse: 'flex flex-col-reverse sm:flex-row', // Reverse on mobile
      flexSidebar: 'flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-8', // Sidebar layout
      flexHero: 'flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12', // Hero layout
      flexHeader: 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6', // Header layout
      flexFooter: 'flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6', // Footer layout
      
      // Typography Patterns - Responsive text sizing and spacing
      textHero: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight', // Hero text
      textTitle: 'text-2xl sm:text-3xl md:text-4xl font-bold leading-tight', // Title text
      textSubtitle: 'text-xl sm:text-2xl md:text-3xl font-semibold leading-snug', // Subtitle text
      textHeading: 'text-lg sm:text-xl md:text-2xl font-semibold leading-snug', // Heading text
      textSubheading: 'text-base sm:text-lg md:text-xl font-medium leading-relaxed', // Subheading text
      textBody: 'text-sm sm:text-base md:text-lg leading-relaxed', // Body text
      textLarge: 'text-base sm:text-lg md:text-xl leading-relaxed', // Large body text
      textSmall: 'text-xs sm:text-sm md:text-base leading-relaxed', // Small text
      textCaption: 'text-xs sm:text-sm leading-normal', // Caption text
      textQuote: 'text-lg sm:text-xl md:text-2xl italic leading-relaxed', // Quote text
      textDisplay: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none', // Display text
      textOverline: 'text-xs sm:text-sm font-medium uppercase tracking-wide', // Overline text
      
      // Spacing Patterns - Responsive spacing and padding
      spacingTight: 'space-y-2 sm:space-y-3 md:space-y-4', // Tight spacing
      spacingNormal: 'space-y-4 sm:space-y-6 md:space-y-8', // Normal spacing
      spacingLoose: 'space-y-6 sm:space-y-8 md:space-y-12', // Loose spacing
      spacingGenerous: 'space-y-8 sm:space-y-12 md:space-y-16', // Generous spacing
      spacingSection: 'space-y-12 sm:space-y-16 md:space-y-20', // Section spacing
      spacingPage: 'space-y-16 sm:space-y-20 md:space-y-24', // Page spacing
      spacingHorizontal: 'space-x-2 sm:space-x-4 md:space-x-6', // Horizontal spacing
      spacingHorizontalLarge: 'space-x-4 sm:space-x-6 md:space-x-8', // Large horizontal spacing
      
      // Padding Patterns - Responsive padding
      paddingTight: 'p-2 sm:p-3 md:p-4', // Tight padding
      paddingNormal: 'p-4 sm:p-6 md:p-8', // Normal padding
      paddingLoose: 'p-6 sm:p-8 md:p-12', // Loose padding
      paddingGenerous: 'p-8 sm:p-12 md:p-16', // Generous padding
      paddingSection: 'py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8', // Section padding
      paddingCard: 'p-4 sm:p-6 md:p-8', // Card padding
      paddingModal: 'p-6 sm:p-8 md:p-10', // Modal padding
      paddingForm: 'p-4 sm:p-6 md:p-8', // Form padding
      paddingHero: 'py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8', // Hero padding
      paddingHeader: 'py-4 sm:py-6 px-4 sm:px-6 md:px-8', // Header padding
      paddingFooter: 'py-8 sm:py-12 px-4 sm:px-6 md:px-8', // Footer padding
      
      // Margin Patterns - Responsive margins
      marginTight: 'm-2 sm:m-3 md:m-4', // Tight margin
      marginNormal: 'm-4 sm:m-6 md:m-8', // Normal margin
      marginLoose: 'm-6 sm:m-8 md:m-12', // Loose margin
      marginGenerous: 'm-8 sm:m-12 md:m-16', // Generous margin
      marginSection: 'my-8 sm:my-12 md:my-16', // Section margin
      marginHorizontal: 'mx-4 sm:mx-6 md:mx-8', // Horizontal margin
      marginVertical: 'my-4 sm:my-6 md:my-8', // Vertical margin
      marginTop: 'mt-4 sm:mt-6 md:mt-8', // Top margin
      marginBottom: 'mb-4 sm:mb-6 md:mb-8', // Bottom margin
      marginAuto: 'mx-auto', // Auto margin for centering
      
      // Width Patterns - Responsive widths
      widthFull: 'w-full', // Full width
      widthScreen: 'w-screen', // Screen width
      widthContainer: 'w-full max-w-7xl', // Container width
      widthContent: 'w-full max-w-4xl', // Content width
      widthNarrow: 'w-full max-w-2xl', // Narrow width
      widthWide: 'w-full max-w-6xl', // Wide width
      widthHalf: 'w-full sm:w-1/2', // Half width on larger screens
      widthThird: 'w-full sm:w-1/3', // Third width on larger screens
      widthTwoThirds: 'w-full sm:w-2/3', // Two-thirds width on larger screens
      widthQuarter: 'w-full sm:w-1/4', // Quarter width on larger screens
      widthThreeQuarters: 'w-full sm:w-3/4', // Three-quarters width on larger screens
      widthAuto: 'w-auto', // Auto width
      widthFit: 'w-fit', // Fit content width
      widthMin: 'w-min', // Minimum width
      widthMax: 'w-max', // Maximum width
      
      // Height Patterns - Responsive heights
      heightFull: 'h-full', // Full height
      heightScreen: 'h-screen', // Screen height
      heightHalf: 'h-1/2', // Half height
      heightThird: 'h-1/3', // Third height
      heightTwoThirds: 'h-2/3', // Two-thirds height
      heightQuarter: 'h-1/4', // Quarter height
      heightThreeQuarters: 'h-3/4', // Three-quarters height
      heightAuto: 'h-auto', // Auto height
      heightFit: 'h-fit', // Fit content height
      heightMin: 'h-min', // Minimum height
      heightMax: 'h-max', // Maximum height
      heightViewport: 'min-h-screen', // Minimum viewport height
      heightSection: 'min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh]', // Section height
      heightHero: 'min-h-[80vh] sm:min-h-[90vh] md:min-h-screen', // Hero height
      
      // Navigation Patterns - Responsive navigation layouts
      navMobile: 'flex flex-col space-y-2 sm:space-y-4', // Mobile navigation
      navDesktop: 'hidden md:flex md:items-center md:space-x-6 lg:space-x-8', // Desktop navigation
      navFlex: 'flex flex-col md:flex-row md:items-center md:space-x-6 space-y-2 md:space-y-0', // Flexible navigation
      navResponsive: 'flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0', // Responsive navigation
      navSidebar: 'flex flex-col space-y-2 sm:space-y-4', // Sidebar navigation
      navTabs: 'flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0', // Tab navigation
      navBreadcrumb: 'flex flex-wrap items-center space-x-2 sm:space-x-4', // Breadcrumb navigation
      navPagination: 'flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0', // Pagination navigation
      
      // Content Patterns - Responsive content layouts
      contentCentered: 'flex flex-col items-center text-center space-y-4 sm:space-y-6', // Centered content
      contentLeft: 'flex flex-col items-start text-left space-y-4 sm:space-y-6', // Left-aligned content
      contentRight: 'flex flex-col items-end text-right space-y-4 sm:space-y-6', // Right-aligned content
      contentGrid: 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8', // Content grid
      contentSidebar: 'grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8', // Sidebar content
      contentHero: 'flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12', // Hero content
      contentFeature: 'flex flex-col md:flex-row md:items-center gap-6 md:gap-8', // Feature content
      contentTestimonial: 'flex flex-col items-center text-center space-y-4 sm:space-y-6', // Testimonial content
      contentFAQ: 'space-y-4 sm:space-y-6', // FAQ content
      contentBlog: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none', // Blog content
      contentCard: 'flex flex-col space-y-3 sm:space-y-4', // Card content
      contentModal: 'flex flex-col space-y-4 sm:space-y-6', // Modal content
      
      // Media Patterns - Responsive media handling
      mediaContainer: 'relative w-full', // Media container
      mediaRatio: 'aspect-w-16 aspect-h-9', // 16:9 aspect ratio
      mediaSquare: 'aspect-w-1 aspect-h-1', // Square aspect ratio
      mediaPortrait: 'aspect-w-3 aspect-h-4', // Portrait aspect ratio
      mediaLandscape: 'aspect-w-4 aspect-h-3', // Landscape aspect ratio
      mediaImage: 'w-full h-auto object-cover', // Responsive image
      mediaVideo: 'w-full h-auto', // Responsive video
      mediaEmbed: 'w-full aspect-w-16 aspect-h-9', // Responsive embed
      mediaGallery: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4', // Media gallery
      mediaSlider: 'flex overflow-x-auto space-x-4 sm:space-x-6', // Media slider
      
      // Layout Patterns - Responsive layout components
      layoutStack: 'flex flex-col space-y-6 sm:space-y-8 lg:space-y-12', // Stack layout
      layoutGrid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8', // Grid layout
      layoutSidebar: 'flex flex-col lg:flex-row gap-6 lg:gap-8', // Sidebar layout
      layoutHero: 'flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12', // Hero layout
      layoutFeature: 'flex flex-col md:flex-row md:items-center gap-6 md:gap-8', // Feature layout
      layoutTestimonial: 'flex flex-col items-center text-center', // Testimonial layout
      layoutPricing: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8', // Pricing layout
      layoutTeam: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6', // Team layout
      layoutStats: 'grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6', // Stats layout
      layoutBlog: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8', // Blog layout
      layoutPortfolio: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6', // Portfolio layout
      layoutDashboard: 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6', // Dashboard layout
      
      // Visibility Patterns - Responsive visibility controls
      showMobile: 'block sm:hidden', // Show on mobile only
      showTablet: 'hidden sm:block lg:hidden', // Show on tablet only
      showDesktop: 'hidden lg:block', // Show on desktop only
      showSmallUp: 'block', // Show on small screens and up
      showMediumUp: 'hidden sm:block', // Show on medium screens and up
      showLargeUp: 'hidden lg:block', // Show on large screens and up
      hideMobile: 'hidden sm:block', // Hide on mobile
      hideTablet: 'block sm:hidden lg:block', // Hide on tablet
      hideDesktop: 'block lg:hidden', // Hide on desktop
      hideSmallUp: 'hidden', // Hide on small screens and up
      hideMediumUp: 'block sm:hidden', // Hide on medium screens and up
      hideLargeUp: 'block lg:hidden', // Hide on large screens and up
      
      // Breakpoint Patterns - Responsive breakpoint utilities
      breakpointSm: 'sm:', // Small breakpoint prefix
      breakpointMd: 'md:', // Medium breakpoint prefix
      breakpointLg: 'lg:', // Large breakpoint prefix
      breakpointXl: 'xl:', // Extra large breakpoint prefix
      breakpoint2xl: '2xl:', // 2x extra large breakpoint prefix
      breakpointMax: 'max-sm:', // Max small breakpoint prefix
      breakpointOnly: 'sm:max-lg:', // Only medium breakpoint prefix
      
      // Responsive Utilities - Common responsive patterns
      centerContent: 'flex flex-col items-center justify-center text-center', // Center content
      stackToRow: 'flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6', // Stack to row
      rowToStack: 'flex flex-row sm:flex-col sm:items-start gap-4 sm:gap-6', // Row to stack
      wrapContent: 'flex flex-wrap gap-2 sm:gap-4', // Wrap content
      scrollContainer: 'overflow-x-auto', // Horizontal scroll container
      scrollVertical: 'overflow-y-auto', // Vertical scroll container
      scrollHidden: 'overflow-hidden', // Hidden scroll
      scrollVisible: 'overflow-visible', // Visible scroll
      scrollSmooth: 'scroll-smooth', // Smooth scroll
      
      // Performance Patterns - Responsive performance optimization
      lazyLoad: 'loading-lazy', // Lazy loading
      preload: 'loading-eager', // Eager loading
      contain: 'contain-layout contain-style', // CSS containment
      willChange: 'will-change-transform', // Will change optimization
      gpuAccelerated: 'transform-gpu', // GPU acceleration
      backfaceHidden: 'backface-hidden', // Backface visibility
      
      // Accessibility Patterns - Responsive accessibility
      screenReader: 'sr-only sm:not-sr-only', // Screen reader responsive
      focusVisible: 'focus-visible:ring-2 focus-visible:ring-divino-500/50', // Focus visible
      reducedMotion: 'motion-reduce:transition-none motion-reduce:transform-none', // Reduced motion
      highContrast: 'contrast-more:border-2 contrast-more:border-black', // High contrast

      
      // Debug Patterns - Responsive debugging utilities
      debugGrid: 'debug-grid', // Debug grid overlay
      debugBreakpoint: 'debug-breakpoint', // Debug breakpoint indicator
      debugSpacing: 'debug-spacing', // Debug spacing visualization
      debugTouch: 'debug-touch', // Debug touch areas
      debugFocus: 'debug-focus', // Debug focus states
      debugColors: 'debug-colors', // Debug color contrast
      debugLayout: 'debug-layout', // Debug layout structure
    },

    // Empty states - Enhanced styling
    empty: {
      container: 'flex flex-col items-center justify-center p-8 text-center',
      icon: 'w-12 h-12 text-divino-500/40 mb-4',
      title: 'text-lg font-semibold text-divino-500 mb-2',
      description: 'text-divino-500/70 max-w-md leading-relaxed',
      action: 'mt-6'
    },

    // Dashboard specific styles - Enhanced with better visual hierarchy
    dashboard: {
      container: 'space-y-6',
      header: 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6',
      title: 'text-2xl font-bold text-divino-500',
      subtitle: 'text-divino-500/70 leading-relaxed',
      section: 'bg-white rounded-xl p-6 shadow-sm border border-divino-500/20 hover:shadow-md transition-shadow',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
      card: 'bg-white rounded-xl p-6 shadow-sm border border-divino-500/20 hover:shadow-md hover:border-divino-500/30 transition-all',
      stat: 'flex items-center justify-between',
      statValue: 'text-2xl font-bold text-divino-500',
      statLabel: 'text-sm text-divino-500/70',
      statIcon: 'w-8 h-8 text-divino-500',
      statCard: 'bg-white rounded-xl p-6 shadow-sm border border-divino-500/20 hover:shadow-md transition-shadow'
    },

    // Dropdown Menu - Standardized dropdown component
    dropdown: {
      menu: 'bg-white rounded-lg shadow-lg border border-navy/20 py-1 min-w-40 z-[9999]',
      menuItem: 'w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-navy/5 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg',
      menuItemVariants: {
        default: 'text-gray-700 hover:bg-navy/5',
        danger: 'text-red-700 hover:bg-red-50',
        warning: 'text-amber-700 hover:bg-amber-50'
      },
      menuItemDisabled: 'opacity-50 cursor-not-allowed hover:bg-transparent'
    },

    // Moderation specific styles - Enhanced consistency
    moderation: {
      queue: 'space-y-4',
      item: 'bg-white rounded-xl p-6 shadow-sm border border-divino-500/20 hover:shadow-md transition-shadow',
      header: 'flex items-center justify-between mb-4',
      title: 'text-lg font-semibold text-divino-500',
      meta: 'text-sm text-divino-500/60',
      content: 'mb-4 text-divino-500/80',
      actions: 'flex items-center space-x-2',
      priority: 'px-2 py-1 rounded-full text-xs font-medium',
      status: 'px-3 py-1 rounded-full text-sm font-medium',
      workloadCard: 'bg-white rounded-xl p-6 shadow-sm border border-divino-500/20',
      filterPanel: 'bg-divino-500/5 p-4 rounded-lg border border-divino-500/20',
      actionButton: 'px-4 py-2 text-sm font-medium rounded-lg border border-divino-500/20 hover:bg-divino-500/5 hover:border-divino-500/30 transition-all'
    },
    
    // Buttons - Enhanced with better landing page alignment and proper text centering
    button: {
      primary: 'min-h-[44px] px-6 py-3 bg-divino-500 text-white border-2 border-divino-500 rounded-xl font-medium hover:bg-divino-600 hover:border-divino-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      secondary: 'min-h-[44px] px-6 py-3 border-2 border-divino-500 text-divino-500 bg-transparent rounded-xl font-medium hover:bg-divino-500/5 hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      tertiary: 'min-h-[44px] px-6 py-3 bg-divino-500/10 text-divino-500 rounded-xl font-medium hover:bg-divino-500/15 hover:scale-[1.02] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      ghost: 'min-h-[44px] px-4 py-2 text-divino-500 hover:bg-divino-500/5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      outline: 'min-h-[44px] px-6 py-3 border-2 border-divino-500/30 text-divino-500 bg-transparent rounded-xl font-medium hover:bg-divino-500/5 hover:border-divino-500/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap', // For light backgrounds (default)
      outlineDark: 'min-h-[44px] px-6 py-3 border-2 border-white/50 text-white bg-transparent rounded-xl font-medium hover:bg-white/10 hover:border-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap', // For dark backgrounds
      accent: 'min-h-[44px] px-6 py-3 bg-cyan-accent-500 text-divino-500 rounded-xl font-bold hover:opacity-90 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-accent-500/50 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap', // Landing page style
      impact: 'min-h-[44px] px-6 py-3 bg-impact-500 text-white rounded-xl font-medium hover:bg-impact-600 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-impact-400 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      success: 'min-h-[44px] px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      warning: 'min-h-[44px] px-6 py-3 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      danger: 'min-h-[44px] px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 touch-manipulation text-sm sm:text-base text-center whitespace-nowrap',
      large: 'min-h-[52px] px-8 py-4 text-base sm:text-lg font-semibold text-center whitespace-nowrap',
      small: 'px-4 py-2 text-sm font-medium text-center whitespace-nowrap', // Matches input height (38px)
      cta: 'w-full sm:w-auto bg-cyan-accent-500 hover:opacity-90 text-divino-500 font-bold py-4 px-8 rounded-lg text-lg transition-opacity transform hover:scale-105 touch-manipulation text-center whitespace-nowrap', // Landing page CTA style
      ctaSecondary: 'w-full sm:w-auto bg-transparent border-2 border-white/50 hover:bg-white/10 hover:border-white text-white font-medium py-4 px-8 rounded-lg text-lg transition-colors touch-manipulation text-center whitespace-nowrap' // Landing page secondary CTA
    },
    
    // Typography - Enhanced hierarchy aligned with landing page
    heading: {
      hero: 'text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight md:leading-tight text-white',
      heroDark: 'text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight md:leading-tight text-divino-500', // For light backgrounds
      heroAccent: 'text-cyan-accent-500', // For highlighted text in hero
      h1: 'text-2xl sm:text-3xl md:text-4xl font-extrabold text-divino-500',
      h2: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-divino-500',
      h3: 'text-lg sm:text-xl md:text-2xl font-semibold text-divino-500/90',
      h4: 'text-base sm:text-lg font-semibold text-divino-500/80',
      h5: 'text-sm sm:text-base font-semibold text-divino-500/70',
      subtitle: 'text-divino-500/70 leading-relaxed text-base sm:text-lg md:text-xl',
      subtitleLight: 'text-white/90 leading-relaxed text-base sm:text-lg md:text-xl', // For dark backgrounds
      lead: 'max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed', // Landing page hero subtitle
      body: 'text-gray-600 leading-relaxed text-sm sm:text-base',
      bodyLarge: 'text-gray-600 leading-relaxed text-base sm:text-lg',
      bodyLight: 'text-gray-300 leading-relaxed', // For dark backgrounds
      bodyDark: 'text-divino-500/80 leading-relaxed text-sm sm:text-base', // For light backgrounds with divino text
      caption: 'text-xs sm:text-sm text-gray-500',
      captionDark: 'text-xs sm:text-sm text-divino-500/60', // For light backgrounds
      small: 'text-xs text-gray-400',
      smallDark: 'text-xs text-divino-500/50', // For light backgrounds
      landingSection: 'text-3xl lg:text-4xl font-extrabold', // For landing page sections
      landingSubtitle: 'mt-4 max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed' // For landing page section subtitles
    },

    // Form elements - Enhanced with better touch support
    input: {
      base: 'w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 placeholder-gray-400 touch-manipulation hover:border-gray-400',
      error: 'border-red-300 focus:ring-red-500 focus:border-red-300',
      success: 'border-green-300 focus:ring-green-500 focus:border-green-300',
      dark: 'bg-divino-500/10 border-divino-500/30 text-white placeholder:text-gray-300 focus:bg-divino-500/20',
      large: 'px-6 py-5 text-lg' // Larger form inputs
    },
    
    select: {
      base: 'w-full pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 touch-manipulation appearance-none cursor-pointer hover:border-gray-400',
      dark: 'bg-divino-500/10 border-divino-500/30 text-white focus:bg-divino-500/20',
      // Wrapper for custom dropdown arrow
      wrapper: 'relative',
      arrow: 'pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400'
    },
    
    // Navigation - Enhanced with landing page styles
    nav: {
      link: 'text-divino-500 hover:text-divino-600 transition-colors duration-200 font-medium py-2 px-3 rounded-lg min-h-[44px] flex items-center touch-manipulation ' +
            'hover:scale-[1.02] hover:bg-divino-500/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-divino-500/50 ' +
            'hover:shadow-divino-500/10 shadow-sm',
      linkLight: 'text-white/80 hover:text-cyan-accent-500 transition-colors duration-200 font-medium touch-manipulation', // For dark backgrounds (landing page)
      activeLink: 'text-divino-500 font-semibold',
      activeLinkLight: 'text-cyan-accent-500 font-semibold', // For dark backgrounds
      breadcrumb: 'text-gray-600 hover:text-divino-500/70 transition-colors duration-200',
      mobileMenu: 'text-xl font-medium text-white hover:text-cyan-accent-500 transition-colors touch-manipulation', // Mobile menu links
      header: 'bg-divino-500/70 backdrop-blur-md fixed top-0 left-0 right-0 z-30 shadow-lg', // Landing page header style
      footer: 'bg-divino-500 py-12 text-gray-400' // Landing page footer style
    },
    
    // Status badges - Consistent styling for all badges
    badge: {
      base: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium min-h-[24px]',
      success: 'bg-green-100 text-green-800 border border-green-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      warning: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      error: 'bg-red-100 text-red-800 border border-red-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      info: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      primary: 'bg-divino-100 text-divino-800 border border-divino-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center', // Better contrast
      secondary: 'bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      impact: 'bg-impact-100 text-impact-800 border border-impact-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      accent: 'bg-cyan-accent-100 text-cyan-accent-800 border border-cyan-accent-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      
      // Special badge variants for specific use cases - now consistent
      editable: 'bg-orange-100 text-orange-800 border border-orange-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      draft: 'bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      
      // Size variants for when needed
      small: 'px-2 py-1 text-xs min-h-[20px]',
      large: 'px-4 py-2 text-sm min-h-[32px]'
    },
    
    // Investment status with standard green accents
    investmentStatus: {
      active: 'bg-green-100 text-green-800 border border-green-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      completed: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      pending: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center',
      cancelled: 'bg-red-100 text-red-800 border border-red-200 px-3 py-2 rounded-full text-sm min-h-[32px] flex items-center'
    },
    
    // Project status badges - Complete status system for projects
    projectStatus: {
      active: 'bg-green-100 text-green-800 border border-green-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      draft: 'bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      submitted: 'bg-blue-100 text-blue-800 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      under_review: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      approved: 'bg-green-100 text-green-800 border border-green-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      completed: 'bg-green-100 text-green-800 border border-green-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      cancelled: 'bg-red-100 text-red-800 border border-red-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      suspended: 'bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center',
      rejected: 'bg-red-100 text-red-800 border border-red-200 px-3 py-1 rounded-full text-xs font-medium min-h-[24px] inline-flex items-center'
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
    
    // Progress indicators - New divino-blue system
    progress: {
      bar: 'w-full h-3 bg-divino-500/10 rounded-full overflow-hidden',
      fill: 'h-full bg-divino-500 rounded-full transition-all duration-300',
      fillPrimary: 'h-full bg-divino-600 rounded-full transition-all duration-300',
      fillAccent: 'h-full bg-cyan-accent-500 rounded-full transition-all duration-300', // New accent fill
      fillSuccess: 'h-full bg-green-500 rounded-full transition-all duration-300',
      fillImpact: 'h-full bg-impact-500 rounded-full transition-all duration-300',
      text: 'text-sm font-medium text-divino-500'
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
      label: 'font-medium text-divino-700',
      
      // Layout spacing
      spacing: {
        sm: 'gap-2',
        md: 'gap-3',
        lg: 'gap-4'
      }
    },
    
    // Dividers
    divider: {
      horizontal: 'w-full h-px bg-divino-500/20',
      vertical: 'w-px h-full bg-divino-500/20'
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
      overlay: 'fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4',
      content: 'bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-divino-500/20',
      header: 'flex justify-between items-center p-6 border-b border-divino-500/20',
      body: 'p-6',
      footer: 'flex justify-end gap-3 p-6 border-t border-divino-500/20',
      closeButton: 'text-gray-400 hover:text-gray-600 transition-colors duration-200',
      title: 'text-lg font-semibold text-divino-500',
      
      // Report Modal Variants
      report: {
        overlay: 'fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity z-[9999] overflow-hidden',
        container: 'fixed inset-0 flex items-center justify-center p-4',
        content: 'relative bg-white rounded-lg shadow-2xl max-w-6xl max-h-[90vh] overflow-hidden flex flex-col',
        header: 'flex items-center justify-between p-6 border-b border-gray-200',
        title: 'text-xl font-bold text-navy',
        subtitle: 'text-sm text-gray-600 mt-1',
        actions: 'flex items-center space-x-3',
        printButton: 'flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy-dark transition-colors',
        closeButton: 'text-gray-400 hover:text-gray-600 transition-colors',
        scrollableContent: 'flex-1 overflow-y-auto'
      }
    },
    


    // Tables - Updated to match Card component styling with white background
    table: {
      container: 'bg-white rounded-xl shadow-sm border border-divino-500/20 overflow-hidden overflow-x-auto',
      table: 'min-w-full divide-y divide-divino-500/20',
      header: 'bg-divino-500/5',
      headerCell: 'px-6 py-3 text-left text-xs font-medium text-divino-700 uppercase tracking-wider',
      body: 'bg-white divide-y divide-divino-500/10',
      row: 'hover:bg-divino-500/5 transition-colors duration-200',
      cell: 'px-6 py-4 whitespace-nowrap text-sm text-gray-900'
    },

    // Tabs
    tabs: {
      container: 'w-full',
      list: 'border-b border-divino-500/20',
      tab: 'inline-block px-4 py-2 text-sm font-medium text-divino-500/70 hover:text-divino-500 border-b-2 border-transparent hover:border-divino-500/30 transition-colors duration-200',
      activeTab: 'text-divino-500 border-divino-500',
      panel: 'py-4'
    },

    // Alerts
    alert: {
      base: 'p-4 rounded-lg border flex items-start space-x-3',
      success: 'bg-green-50 border-green-200 text-green-800',
      warning: 'bg-amber-50 border-amber-200 text-amber-800',
      error: 'bg-red-50 border-red-200 text-red-800',
      info: 'bg-blue-50 border-blue-200 text-blue-800',
      primary: 'bg-divino-50 border-divino-200 text-divino-800', // Updated with new colors
      icon: 'w-5 h-5 flex-shrink-0 mt-0.5'
    },

    // Project categories - Enhanced with new accent colors
    categories: {
      card: {
        base: 'p-6 transition-all duration-200 hover:shadow-lg border-l-4 min-h-[140px] flex flex-col',
        header: 'flex items-center space-x-4 mb-4 min-h-[60px]',
        icon: 'w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0',
        content: 'flex-1',
        title: 'text-lg font-semibold mb-1',
        text: 'text-gray-600',
        description: 'flex-1 flex items-center'
      },
      social: {
        background: 'bg-red-50 hover:bg-red-100',
        border: 'border-red-400',
        icon: 'bg-red-500',
        title: 'text-red-800',
        text: 'text-red-700',
        count: 'text-red-600'
      },
      education: {
        background: 'bg-blue-50 hover:bg-blue-100',
        border: 'border-blue-400',
        icon: 'bg-blue-500',
        title: 'text-blue-800',
        text: 'text-blue-700',
        count: 'text-blue-600'
      },
      environment: {
        background: 'bg-green-50 hover:bg-green-100',
        border: 'border-green-400',
        icon: 'bg-green-500',
        title: 'text-green-800',
        text: 'text-green-700',
        count: 'text-green-600'
      },
      health: {
        background: 'bg-purple-50 hover:bg-purple-100',
        border: 'border-purple-400',
        icon: 'bg-purple-500',
        title: 'text-purple-800',
        text: 'text-purple-700',
        count: 'text-purple-600'
      },
      technology: {
        background: 'bg-cyan-50 hover:bg-cyan-100',
        border: 'border-cyan-400',
        icon: 'bg-cyan-500',
        title: 'text-cyan-800',
        text: 'text-cyan-700',
        count: 'text-cyan-600'
      }
    },

    // Navigation header - Updated with new colors
    navigation: {
      header: 'flex items-center justify-between py-2 px-0 mb-2', // Slightly more padding, still minimal
      buttonGroup: 'flex items-center space-x-3',
      actionGroup: 'flex items-center space-x-2',
      backButton: 'flex items-center space-x-2',
      spacing: {
        tight: 'py-1 px-2 mb-2',
        normal: 'py-2 px-3 mb-3',
        loose: 'py-3 px-4 mb-4',
        section: 'py-4 px-6 mb-6'
      }
    },

    // Video components
    video: {
      container: 'bg-white rounded-xl shadow-lg overflow-hidden border border-divino-500/20',
      header: 'p-6 border-b border-divino-500/20',
      title: 'text-lg font-semibold text-divino-500 mb-2',
      description: 'text-gray-600 text-sm',
      embedContainer: 'relative bg-gray-100',
      iframe: 'w-full h-full',
      badge: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      youtubeBadge: 'bg-red-100 text-red-800',
      tiktokBadge: 'bg-gray-100 text-gray-800',
      footer: 'p-4 bg-gray-50 border-t border-divino-500/20',
      link: 'text-divino-500 hover:text-divino-600 text-sm font-medium',
      // Video components - Enhanced with divino colors
      icons: {
        play: 'w-6 h-6 text-white',
        external: 'w-4 h-4 text-divino-500',
        default: '🎬',
        youtube: '📺',
        tiktok: '🎵'
      },
      embed: {
        youtube: 'aspect-video w-full',
        tiktok: 'aspect-[9/16] w-full max-w-sm mx-auto',
        container: 'relative bg-divino-500/5 rounded-lg overflow-hidden',
        fallback: 'flex flex-col items-center justify-center p-8 bg-divino-500/5 rounded-lg'
      },
      metadata: {
        container: 'flex items-center justify-between text-sm text-divino-500/70',
        platform: 'font-medium',
        duration: 'text-divino-500/60',
        label: 'text-lg font-semibold text-divino-500 mb-2',
        link: 'text-divino-500 hover:text-divino-600 text-sm font-medium'
      }
    },

    // Hero sections - Landing page inspired layouts
    hero: {
      container: 'min-h-screen flex items-center hero-background pt-24 pb-12',
      content: 'container mx-auto px-4 sm:px-6 lg:px-8 text-center z-10',
      background: 'hero-background', // Uses custom CSS class from landing page
      title: 'text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight md:leading-tight',
      titleLight: 'text-white',
      accent: 'text-cyan-accent-500',
      subtitle: 'mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed',
      actions: 'mt-10 flex flex-col sm:flex-row justify-center items-center gap-4',
      quickLinks: 'mt-8 flex flex-wrap justify-center gap-4 text-sm'
    },

    // Sections - Landing page inspired section layouts
    sections: {
      default: 'py-20 sm:py-28',
      compact: 'py-12 sm:py-16',
      dark: 'bg-divino-500 text-white',
      darkBlue: 'bg-divino-dark text-white', // Uses divino-dark-blue
      light: 'bg-gray-50',
      content: 'container mx-auto px-4 sm:px-6 lg:px-8',
      header: 'text-center mb-16',
      grid: 'mt-16 grid md:grid-cols-3 gap-8 lg:gap-12',
      cardGrid: 'mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto'
    },

    // Feature cards - Landing page style
    feature: {
      card: 'bg-white/5 p-8 rounded-xl border border-white/10 hover:border-white/20 transition-colors',
      cardLight: 'bg-white p-8 rounded-xl border border-divino-500/10 hover:border-divino-500/20 transition-colors',
      icon: 'bg-cyan-accent-500/10 inline-flex p-3 rounded-lg',
      iconLight: 'bg-divino-500/10 inline-flex p-3 rounded-lg',
      title: 'mt-6 text-xl font-bold text-white',
      titleLight: 'mt-6 text-xl font-bold text-divino-500',
      description: 'mt-2 text-gray-300 leading-relaxed',
      descriptionLight: 'mt-2 text-gray-600 leading-relaxed'
    },

    // Stats/metrics - Landing page style
    stats: {
      container: 'mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto',
      card: 'bg-divino-500/80 p-4 rounded-lg text-center',
      value: 'text-3xl font-bold text-cyan-accent-500',
      label: 'text-sm text-gray-300'
    },

    // Quick access links - Landing page style
    quickAccess: {
      container: 'mt-8 flex flex-wrap justify-center gap-4 text-sm',
      link: 'flex items-center gap-2 text-white/80 hover:text-white transition-colors touch-manipulation',
      icon: 'w-4 h-4'
    },

    // Scrollbar utilities
    scrollbar: {
      hide: 'scrollbar-hide',
      thin: 'scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-divino-500/20 hover:scrollbar-thumb-divino-500/40'
    },

    // Responsive utilities (merged into main responsive patterns section above)

    // Form Patterns - Comprehensive form layout and field patterns
    form: {
      // Form sections and containers
      section: {
        // Main form section container
        container: 'space-y-6',
        
        // Form section with header and content
        withHeader: 'space-y-6',
        header: 'pb-4 border-b border-divino-500/20',
        title: 'text-lg font-semibold text-divino-500 mb-2',
        subtitle: 'text-sm text-divino-500/70 leading-relaxed',
        content: 'space-y-4',
        
        // Form section with background
        highlighted: 'bg-divino-500/5 p-6 rounded-xl border border-divino-500/15 space-y-4',
        
        // Nested form section
        nested: 'ml-6 pl-6 border-l-2 border-divino-500/20 space-y-4',
        
        // Compact form section
        compact: 'space-y-3',
        
        // Form section with divider
        divided: 'border-t border-divino-500/15 pt-6 space-y-4',
        
        // Form summary section
        summary: 'bg-gradient-to-br from-divino-500/5 to-cyan-accent-500/5 p-6 rounded-xl border border-divino-500/15 space-y-4'
      },
      
      // Field group patterns
      fieldGroup: {
        // Basic field group (field + label + error)
        base: 'space-y-2',
        
        // Field group with help text
        withHelp: 'space-y-2',
        
        // Field group with description
        withDescription: 'space-y-2',
        
        // Field group with character count
        withCount: 'space-y-2',
        
        // Field group with validation icon
        withValidation: 'space-y-2',
        
        // Inline field group (horizontal layout)
        inline: 'flex items-center space-x-3',
        
        // Field group with conditional content
        conditional: 'space-y-2',
        
        // Field group wrapper for grid layouts
        gridItem: 'flex flex-col space-y-2',
        
      // Field group for checkbox/radio
      choice: 'flex items-center space-x-3',
        
        // Field group with custom spacing
        compact: 'space-y-1',
        spacious: 'space-y-4'
      },
      
      // Label patterns
      label: {
        // Base label styling
        base: 'block text-sm font-medium text-divino-500 mb-2',
        
        // Label with required indicator
        required: 'block text-sm font-medium text-divino-500 mb-2',
        
        // Label for large inputs
        large: 'block text-base font-medium text-divino-500 mb-3',
        
        // Label for small inputs
        small: 'block text-xs font-medium text-divino-500 mb-1',
        
        // Inline label (for checkboxes/radios)
        inline: 'text-sm font-medium text-divino-500 cursor-pointer',
        
        // Label with description
        withDescription: 'block text-sm font-medium text-divino-500 mb-1',
        
        // Label for form sections
        section: 'text-base font-semibold text-divino-500 mb-3',
        
        // Label for form groups
        group: 'text-sm font-semibold text-divino-500 mb-2',
        
        // Disabled label
        disabled: 'block text-sm font-medium text-divino-500/50 mb-2 cursor-not-allowed',
        
        // Error state label
        error: 'block text-sm font-medium text-red-600 mb-2',
        
        // Success state label
        success: 'block text-sm font-medium text-green-600 mb-2'
      },
      
      // Required field indicators
      required: {
        // Asterisk indicator
        asterisk: 'text-red-500 ml-1 font-medium',
        
        // Required badge
        badge: 'ml-2 px-2 py-0.5 text-xs font-medium bg-red-100 text-red-700 rounded-full',
        
        // Required text
        text: 'ml-2 text-xs text-red-600 font-medium',
        
        // Required indicator for inline labels
        inline: 'text-red-500 ml-1',
        
        // Subtle required indicator
        subtle: 'text-red-400 ml-1 text-xs'
      },
      
      // Help text patterns
      help: {
        // Base help text
        base: 'text-sm text-divino-500/70 mt-1 leading-relaxed',
        
        // Help text with icon
        withIcon: 'flex items-start space-x-2 text-sm text-divino-500/70 mt-1',
        
        // Help text for errors
        error: 'text-sm text-red-600 mt-1 leading-relaxed',
        
        // Help text for success
        success: 'text-sm text-green-600 mt-1 leading-relaxed',
        
        // Help text for warnings
        warning: 'text-sm text-amber-600 mt-1 leading-relaxed',
        
        // Inline help text
        inline: 'text-sm text-divino-500/70 ml-2',
        
        // Help text with background
        highlighted: 'text-sm text-divino-500/70 mt-1 p-3 bg-divino-500/5 rounded-lg border border-divino-500/15',
        
        // Character count help text
        count: 'text-sm text-divino-500/70 mt-1 text-right',
        
        // Help text for descriptions
        description: 'text-sm text-divino-500/70 mt-1 leading-relaxed',
        
        // Small help text
        small: 'text-xs text-divino-500/60 mt-1',
        
        // Large help text
        large: 'text-base text-divino-500/70 mt-2 leading-relaxed'
      },
      
      // Error message patterns
      error: {
        // Base error message
        base: 'flex items-center space-x-2 text-sm text-red-600 mt-1',
        
        // Error message with icon
        withIcon: 'flex items-center space-x-2 text-sm text-red-600 mt-1',
        
        // Error message without icon
        text: 'text-sm text-red-600 mt-1 font-medium',
        
        // Inline error message
        inline: 'text-sm text-red-600 ml-2',
        
        // Error message with background
        highlighted: 'flex items-center space-x-2 text-sm text-red-600 mt-1 p-3 bg-red-50 rounded-lg border border-red-200',
        
        // Multiple error messages
        list: 'space-y-1 mt-1',
        listItem: 'flex items-center space-x-2 text-sm text-red-600',
        
        // Error message for form sections
        section: 'flex items-center space-x-2 text-sm text-red-600 mt-2 p-3 bg-red-50 rounded-lg border border-red-200',
        
        // Error summary
        summary: 'p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 space-y-2',
        
        // Error icon
        icon: 'w-4 h-4 text-red-500 flex-shrink-0',
        
        // Error state for inputs
        inputBorder: 'border-red-300 focus:border-red-500 focus:ring-red-500'
      },
      
      // Success message patterns
      success: {
        // Base success message
        base: 'flex items-center space-x-2 text-sm text-green-600 mt-1',
        
        // Success message with icon
        withIcon: 'flex items-center space-x-2 text-sm text-green-600 mt-1',
        
        // Success message without icon
        text: 'text-sm text-green-600 mt-1 font-medium',
        
        // Success message with background
        highlighted: 'flex items-center space-x-2 text-sm text-green-600 mt-1 p-3 bg-green-50 rounded-lg border border-green-200',
        
        // Success icon
        icon: 'w-4 h-4 text-green-500 flex-shrink-0',
        
        // Success state for inputs
        inputBorder: 'border-green-300 focus:border-green-500 focus:ring-green-500'
      },
      
      // Warning message patterns
      warning: {
        // Base warning message
        base: 'flex items-center space-x-2 text-sm text-amber-600 mt-1',
        
        // Warning message with icon
        withIcon: 'flex items-center space-x-2 text-sm text-amber-600 mt-1',
        
        // Warning message with background
        highlighted: 'flex items-center space-x-2 text-sm text-amber-600 mt-1 p-3 bg-amber-50 rounded-lg border border-amber-200',
        
        // Warning icon
        icon: 'w-4 h-4 text-amber-500 flex-shrink-0',
        
        // Warning state for inputs
        inputBorder: 'border-amber-300 focus:border-amber-500 focus:ring-amber-500'
      },
      
      // Form layout patterns
      layout: {
        // Vertical form layout (default)
        vertical: 'space-y-6',
        
        // Horizontal form layout
        horizontal: 'space-y-6',
        horizontalGroup: 'flex items-start space-x-6',
        horizontalLabel: 'flex-shrink-0 w-32 pt-2',
        horizontalField: 'flex-1 min-w-0',
        
        // Inline form layout
        inline: 'flex items-center space-x-4',
        
        // Grid form layout
        grid: 'grid gap-6',
        gridCols2: 'grid grid-cols-1 md:grid-cols-2 gap-6',
        gridCols3: 'grid grid-cols-1 md:grid-cols-3 gap-6',
        gridCols4: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
        
        // Responsive form layout
        responsive: 'space-y-6 md:space-y-8',
        
        // Compact form layout
        compact: 'space-y-4',
        
        // Spacious form layout
        spacious: 'space-y-8'
      },
      
      // Input group patterns
      inputGroup: {
        // Base input group
        base: 'relative',
        
        // Input group with left addon
        withLeftAddon: 'flex',
        leftAddon: 'inline-flex items-center px-3 rounded-l-xl border border-r-0 border-divino-500/20 bg-divino-500/5 text-divino-500 text-sm font-medium',
        leftInput: 'flex-1 min-w-0 rounded-l-none',
        
        // Input group with right addon
        withRightAddon: 'flex',
        rightAddon: 'inline-flex items-center px-3 rounded-r-xl border border-l-0 border-divino-500/20 bg-divino-500/5 text-divino-500 text-sm font-medium',
        rightInput: 'flex-1 min-w-0 rounded-r-none',
        
        // Input group with both addons
        withBothAddons: 'flex',
        middleInput: 'flex-1 min-w-0 rounded-none',
        
        // Input group with button
        withButton: 'flex',
        button: 'inline-flex items-center px-4 py-3 border border-l-0 border-divino-500/20 bg-divino-500 text-white text-sm font-medium rounded-r-xl hover:bg-divino-600 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2'
      },
      
      // Checkbox and radio patterns
      choice: {
        // Base choice container
        container: 'space-y-3',
        
        // Choice item
        item: 'flex items-start space-x-3',
        
        // Choice input
        input: 'mt-1 h-4 w-4 text-divino-500 border-divino-500/30 rounded focus:ring-divino-500/50 focus:ring-2 focus:ring-offset-2',
        
        // Choice label
        label: 'text-sm font-medium text-divino-500 cursor-pointer',
        
        // Choice description
        description: 'text-sm text-divino-500/70 mt-1',
        
        // Choice with description
        withDescription: 'flex items-start space-x-3',
        content: 'flex-1 min-w-0',
        
        // Choice group
        group: 'space-y-4',
        groupTitle: 'text-sm font-semibold text-divino-500 mb-3',
        
        // Inline choices
        inline: 'flex items-center space-x-6',
        inlineItem: 'flex items-center space-x-2',
        
        // Choice card
        card: 'border border-divino-500/20 rounded-xl p-4 hover:border-divino-500/30 transition-colors',
        cardSelected: 'border-divino-500/40 bg-divino-500/5',
        
        // Choice with icon
        withIcon: 'flex items-start space-x-3',
        icon: 'w-5 h-5 text-divino-500 mt-0.5 flex-shrink-0'
      },
      
      // Form validation states
      validation: {
        // Field validation states
        pending: 'border-amber-300 focus:border-amber-500 focus:ring-amber-500',
        valid: 'border-green-300 focus:border-green-500 focus:ring-green-500',
        invalid: 'border-red-300 focus:border-red-500 focus:ring-red-500',
        
        // Validation indicators
        pendingIcon: 'w-4 h-4 text-amber-500 animate-spin',
        validIcon: 'w-4 h-4 text-green-500',
        invalidIcon: 'w-4 h-4 text-red-500',
        
        // Validation messages
        pendingMessage: 'text-sm text-amber-600 mt-1',
        validMessage: 'text-sm text-green-600 mt-1',
        invalidMessage: 'text-sm text-red-600 mt-1'
      },
      
      // Form utilities
      utilities: {
        // Screen reader only text
        srOnly: 'sr-only',
        
        // Required field marker
        requiredMarker: 'text-red-500 ml-1',
        
        // Optional field marker
        optionalMarker: 'text-divino-500/60 ml-1 text-sm',
        
        // Character counter
        charCounter: 'text-sm text-divino-500/70 text-right mt-1',
        charCounterError: 'text-sm text-red-600 text-right mt-1',
        
        // Field separator
        separator: 'border-t border-divino-500/15 my-6',
        
        // Form actions
        actions: 'flex justify-end space-x-3 pt-6 border-t border-divino-500/15',
        actionsLeft: 'flex justify-start space-x-3 pt-6 border-t border-divino-500/15',
        actionsCenter: 'flex justify-center space-x-3 pt-6 border-t border-divino-500/15',
        actionsBetween: 'flex justify-between items-center pt-6 border-t border-divino-500/15',
        
        // Form progress
        progress: 'w-full bg-divino-500/10 rounded-full h-2 mb-6',
        progressBar: 'bg-divino-500 h-2 rounded-full transition-all duration-300',
        
        // Form steps
        steps: 'flex items-center justify-between mb-8',
        step: 'flex items-center space-x-2',
        stepIcon: 'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
        stepIconActive: 'bg-divino-500 text-white',
        stepIconCompleted: 'bg-green-500 text-white',
        stepIconPending: 'bg-divino-500/20 text-divino-500',
        stepLabel: 'text-sm font-medium text-divino-500',
        stepSeparator: 'w-12 h-px bg-divino-500/20 mx-4'
      }
    },

    // Animation Patterns - Comprehensive animation utilities for smooth user experiences
    animation: {
      // Entry animations
      fadeIn: {
        // Basic fade in
        base: 'animate-fadeIn opacity-0',
        
        // Fade in with different durations
        fast: 'animate-fadeIn opacity-0 duration-150',
        normal: 'animate-fadeIn opacity-0 duration-300',
        slow: 'animate-fadeIn opacity-0 duration-500',
        
        // Fade in with delays
        delay100: 'animate-fadeIn opacity-0 delay-100',
        delay200: 'animate-fadeIn opacity-0 delay-200',
        delay300: 'animate-fadeIn opacity-0 delay-300',
        delay500: 'animate-fadeIn opacity-0 delay-500',
        
        // Fade in with scale
        withScale: 'animate-fadeInScale opacity-0 scale-95',
        
        // Fade in with slide up
        withSlideUp: 'animate-fadeInUp opacity-0 translate-y-4',
        
        // Fade in with slide down
        withSlideDown: 'animate-fadeInDown opacity-0 -translate-y-4'
      },
      
      fadeOut: {
        // Basic fade out
        base: 'animate-fadeOut',
        
        // Fade out with different durations
        fast: 'animate-fadeOut duration-150',
        normal: 'animate-fadeOut duration-300',
        slow: 'animate-fadeOut duration-500',
        
        // Fade out with scale
        withScale: 'animate-fadeOutScale scale-95',
        
        // Fade out with slide up
        withSlideUp: 'animate-fadeOutUp -translate-y-4',
        
        // Fade out with slide down
        withSlideDown: 'animate-fadeOutDown translate-y-4'
      },
      
      // Slide animations
      slideUp: {
        // Basic slide up
        base: 'animate-slideUp translate-y-full',
        
        // Slide up with different durations
        fast: 'animate-slideUp translate-y-full duration-150',
        normal: 'animate-slideUp translate-y-full duration-300',
        slow: 'animate-slideUp translate-y-full duration-500',
        
        // Slide up from different distances
        small: 'animate-slideUpSmall translate-y-4',
        medium: 'animate-slideUpMedium translate-y-8',
        large: 'animate-slideUpLarge translate-y-16',
        
        // Slide up with bounce
        withBounce: 'animate-slideUpBounce translate-y-full',
        
        // Slide up with fade
        withFade: 'animate-slideUpFade translate-y-4 opacity-0'
      },
      
      slideDown: {
        // Basic slide down
        base: 'animate-slideDown -translate-y-full',
        
        // Slide down with different durations
        fast: 'animate-slideDown -translate-y-full duration-150',
        normal: 'animate-slideDown -translate-y-full duration-300',
        slow: 'animate-slideDown -translate-y-full duration-500',
        
        // Slide down from different distances
        small: 'animate-slideDownSmall -translate-y-4',
        medium: 'animate-slideDownMedium -translate-y-8',
        large: 'animate-slideDownLarge -translate-y-16',
        
        // Slide down with bounce
        withBounce: 'animate-slideDownBounce -translate-y-full',
        
        // Slide down with fade
        withFade: 'animate-slideDownFade -translate-y-4 opacity-0'
      },
      
      slideLeft: {
        // Basic slide left
        base: 'animate-slideLeft translate-x-full',
        
        // Slide left with different durations
        fast: 'animate-slideLeft translate-x-full duration-150',
        normal: 'animate-slideLeft translate-x-full duration-300',
        slow: 'animate-slideLeft translate-x-full duration-500',
        
        // Slide left from different distances
        small: 'animate-slideLeftSmall translate-x-4',
        medium: 'animate-slideLeftMedium translate-x-8',
        large: 'animate-slideLeftLarge translate-x-16',
        
        // Slide left with fade
        withFade: 'animate-slideLeftFade translate-x-4 opacity-0'
      },
      
      slideRight: {
        // Basic slide right
        base: 'animate-slideRight -translate-x-full',
        
        // Slide right with different durations
        fast: 'animate-slideRight -translate-x-full duration-150',
        normal: 'animate-slideRight -translate-x-full duration-300',
        slow: 'animate-slideRight -translate-x-full duration-500',
        
        // Slide right from different distances
        small: 'animate-slideRightSmall -translate-x-4',
        medium: 'animate-slideRightMedium -translate-x-8',
        large: 'animate-slideRightLarge -translate-x-16',
        
        // Slide right with fade
        withFade: 'animate-slideRightFade -translate-x-4 opacity-0'
      },
      
      // Scale animations
      scaleIn: {
        // Basic scale in
        base: 'animate-scaleIn scale-0',
        
        // Scale in with different durations
        fast: 'animate-scaleIn scale-0 duration-150',
        normal: 'animate-scaleIn scale-0 duration-300',
        slow: 'animate-scaleIn scale-0 duration-500',
        
        // Scale in from different sizes
        small: 'animate-scaleInSmall scale-95',
        medium: 'animate-scaleInMedium scale-90',
        large: 'animate-scaleInLarge scale-75',
        
        // Scale in with bounce
        withBounce: 'animate-scaleInBounce scale-0',
        
        // Scale in with fade
        withFade: 'animate-scaleInFade scale-95 opacity-0',
        
        // Scale in with rotation
        withRotation: 'animate-scaleInRotate scale-0 rotate-180'
      },
      
      scaleOut: {
        // Basic scale out
        base: 'animate-scaleOut',
        
        // Scale out with different durations
        fast: 'animate-scaleOut duration-150',
        normal: 'animate-scaleOut duration-300',
        slow: 'animate-scaleOut duration-500',
        
        // Scale out to different sizes
        small: 'animate-scaleOutSmall scale-95',
        medium: 'animate-scaleOutMedium scale-90',
        large: 'animate-scaleOutLarge scale-75',
        
        // Scale out with fade
        withFade: 'animate-scaleOutFade scale-95 opacity-0'
      },
      
      // Rotation animations
      rotate: {
        // Basic rotation
        clockwise: 'animate-spin',
        counterclockwise: 'animate-spin-reverse',
        
        // Rotation with different speeds
        slow: 'animate-spin-slow',
        fast: 'animate-spin-fast',
        
        // Single rotation
        once: 'animate-rotate-once',
        
        // Pulse rotation
        pulse: 'animate-rotate-pulse',
        
        // Wobble rotation
        wobble: 'animate-wobble'
      },
      
      // Attention seeking animations
      pulse: {
        // Basic pulse
        base: 'animate-pulse',
        
        // Pulse with different intensities
        subtle: 'animate-pulse-subtle',
        strong: 'animate-pulse-strong',
        
        // Pulse with different speeds
        slow: 'animate-pulse-slow',
        fast: 'animate-pulse-fast',
        
        // Pulse with scale
        withScale: 'animate-pulse-scale',
        
        // Pulse with glow
        withGlow: 'animate-pulse-glow'
      },
      
      bounce: {
        // Basic bounce
        base: 'animate-bounce',
        
        // Bounce with different intensities
        subtle: 'animate-bounce-subtle',
        strong: 'animate-bounce-strong',
        
        // Bounce with different speeds
        slow: 'animate-bounce-slow',
        fast: 'animate-bounce-fast',
        
        // Single bounce
        once: 'animate-bounce-once',
        
        // Bounce in place
        inPlace: 'animate-bounce-in-place'
      },
      
      shake: {
        // Basic shake
        base: 'animate-shake',
        
        // Shake with different intensities
        subtle: 'animate-shake-subtle',
        strong: 'animate-shake-strong',
        
        // Shake in different directions
        horizontal: 'animate-shake-x',
        vertical: 'animate-shake-y',
        
        // Single shake
        once: 'animate-shake-once'
      },
      
      // Loading animations
      loading: {
        // Spinner
        spinner: 'animate-spin',
        
        // Dots
        dots: 'animate-pulse',
        
        // Wave
        wave: 'animate-wave',
        
        // Skeleton
        skeleton: 'animate-pulse bg-gradient-to-r from-divino-500/5 via-divino-500/10 to-divino-500/5 bg-[length:200%_100%]',
        
        // Progress
        progress: 'animate-progress',
        
        // Heartbeat
        heartbeat: 'animate-ping'
      },
      
      // Page transitions
      pageTransition: {
        // Fade transition
        fadeIn: 'animate-page-fade-in opacity-0',
        fadeOut: 'animate-page-fade-out',
        
        // Slide transition
        slideInRight: 'animate-page-slide-in-right translate-x-full',
        slideOutLeft: 'animate-page-slide-out-left',
        slideInLeft: 'animate-page-slide-in-left -translate-x-full',
        slideOutRight: 'animate-page-slide-out-right',
        
        // Scale transition
        scaleIn: 'animate-page-scale-in scale-95 opacity-0',
        scaleOut: 'animate-page-scale-out'
      },
      
      // Modal animations
      modal: {
        // Backdrop
        backdropIn: 'animate-modal-backdrop-in opacity-0',
        backdropOut: 'animate-modal-backdrop-out',
        
        // Content
        contentIn: 'animate-modal-content-in scale-95 opacity-0',
        contentOut: 'animate-modal-content-out',
        
        // Slide up modal
        slideUp: 'animate-modal-slide-up translate-y-full',
        slideDown: 'animate-modal-slide-down',
        
        // Side modal
        slideInRight: 'animate-modal-slide-in-right translate-x-full',
        slideOutRight: 'animate-modal-slide-out-right'
      },
      
      // Dropdown animations
      dropdown: {
        // Basic dropdown
        in: 'animate-dropdown-in scale-95 opacity-0',
        out: 'animate-dropdown-out',
        
        // Slide dropdown
        slideDown: 'animate-dropdown-slide-down -translate-y-2 opacity-0',
        slideUp: 'animate-dropdown-slide-up translate-y-2 opacity-0',
        
        // Scale dropdown
        scaleIn: 'animate-dropdown-scale-in scale-95 opacity-0',
        scaleOut: 'animate-dropdown-scale-out'
      },
      
      // Toast animations
      toast: {
        // Slide in from different directions
        slideInTop: 'animate-toast-slide-in-top -translate-y-full',
        slideInBottom: 'animate-toast-slide-in-bottom translate-y-full',
        slideInRight: 'animate-toast-slide-in-right translate-x-full',
        slideInLeft: 'animate-toast-slide-in-left -translate-x-full',
        
        // Slide out
        slideOutTop: 'animate-toast-slide-out-top',
        slideOutBottom: 'animate-toast-slide-out-bottom',
        slideOutRight: 'animate-toast-slide-out-right',
        slideOutLeft: 'animate-toast-slide-out-left',
        
        // Fade
        fadeIn: 'animate-toast-fade-in opacity-0',
        fadeOut: 'animate-toast-fade-out'
      },
      
      // Card animations
      card: {
        // Hover animations
        hover: 'transition-all duration-200 hover:scale-[1.02] hover:-translate-y-1',
        hoverSubtle: 'transition-all duration-200 hover:scale-[1.01]',
        hoverLift: 'transition-all duration-300 hover:scale-[1.03] hover:-translate-y-2',
        hoverGlow: 'transition-all duration-200 hover:shadow-lg hover:shadow-divino-500/20',
        
        // Click animations
        click: 'transition-transform duration-100 active:scale-95',
        
        // Card entrance
        enter: 'animate-card-enter scale-95 opacity-0',
        
        // Card flip
        flip: 'animate-card-flip',
        flipX: 'animate-card-flip-x',
        flipY: 'animate-card-flip-y'
      },
      
      // Button animations
      button: {
        // Hover animations
        hover: 'transition-all duration-200 hover:scale-105',
        hoverSubtle: 'transition-all duration-200 hover:scale-[1.02]',
        hoverLift: 'transition-all duration-200 hover:-translate-y-0.5',
        hoverGlow: 'transition-all duration-200 hover:shadow-lg',
        
        // Click animations
        click: 'transition-transform duration-100 active:scale-95',
        clickStrong: 'transition-transform duration-100 active:scale-90',
        
        // Loading state
        loading: 'relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:animate-shimmer before:-translate-x-full',
        
        // Success animation
        success: 'animate-button-success',
        
        // Error animation
        error: 'animate-button-error animate-shake-once'
      },
      
      // Form animations
      form: {
        // Field focus
        fieldFocus: 'transition-all duration-200 focus-within:scale-[1.01]',
        
        // Error shake
        errorShake: 'animate-shake-once',
        
        // Success pulse
        successPulse: 'animate-pulse-once',
        
        // Field entrance
        fieldEnter: 'animate-fade-in-up opacity-0 translate-y-4',
        
        // Form section slide
        sectionSlide: 'animate-section-slide-in translate-x-8 opacity-0',
        
        // Progress animation
        progressFill: 'transition-all duration-500 ease-out'
      },
      
      // List animations
      list: {
        // Stagger entrance
        staggerEnter: 'animate-stagger-in opacity-0 translate-y-4',
        staggerDelay1: 'animate-stagger-in opacity-0 translate-y-4 delay-75',
        staggerDelay2: 'animate-stagger-in opacity-0 translate-y-4 delay-150',
        staggerDelay3: 'animate-stagger-in opacity-0 translate-y-4 delay-225',
        staggerDelay4: 'animate-stagger-in opacity-0 translate-y-4 delay-300',
        
        // Item hover
        itemHover: 'transition-all duration-200 hover:translate-x-2 hover:bg-divino-500/5',
        
        // Item entrance
        itemEnter: 'animate-list-item-enter scale-95 opacity-0',
        
        // Item removal
        itemRemove: 'animate-list-item-remove scale-95 opacity-0'
      },
      
      // Utility classes
      utilities: {
        // Disable animations for users who prefer reduced motion
        respectMotion: 'motion-reduce:animate-none motion-reduce:transition-none',
        
        // Performance optimizations
        willChange: 'will-change-transform',
        willChangeOpacity: 'will-change-opacity',
        willChangeAuto: 'will-change-auto',
        
        // Hardware acceleration
        hardware: 'transform-gpu',
        
        // Animation fill modes
        forwards: 'fill-forwards',
        backwards: 'fill-backwards',
        both: 'fill-both',
        
        // Animation iteration
        infinite: 'iteration-infinite',
        once: 'iteration-1',
        twice: 'iteration-2',
        
        // Animation direction
        reverse: 'direction-reverse',
        alternate: 'direction-alternate',
        alternateReverse: 'direction-alternate-reverse'
      }
    },

    // Interactive Patterns - Comprehensive interaction patterns for common UI elements
    interactive: {
      // Card interaction patterns
      card: {
        // Basic clickable card
        base: 'bg-white rounded-2xl shadow-md border border-divino-500/20 transition-all duration-200 cursor-pointer touch-manipulation hover:shadow-lg hover:border-divino-500/30 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Card with subtle hover animation
        subtle: 'bg-white rounded-xl shadow-sm border border-divino-500/15 transition-all duration-200 cursor-pointer touch-manipulation hover:shadow-md hover:border-divino-500/25 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Card with lift effect
        lift: 'bg-white rounded-2xl shadow-md border border-divino-500/20 transition-all duration-300 cursor-pointer touch-manipulation hover:shadow-xl hover:border-divino-500/30 hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Card with glow effect
        glow: 'bg-white rounded-2xl shadow-md border border-divino-500/20 transition-all duration-200 cursor-pointer touch-manipulation hover:shadow-lg hover:shadow-divino-500/20 hover:border-divino-500/40 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Card with divino background on hover
        highlight: 'bg-white rounded-2xl shadow-md border border-divino-500/20 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 hover:shadow-lg hover:border-divino-500/40 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Selected/active card state
        active: 'bg-divino-500/5 rounded-2xl shadow-md border-2 border-divino-500/40 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/10 hover:shadow-lg hover:border-divino-500/60 focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Disabled card state
        disabled: 'bg-gray-100 rounded-2xl shadow-sm border border-gray-200 cursor-not-allowed opacity-60 touch-manipulation'
      },
      
      // List item interaction patterns
      listItem: {
        // Basic clickable list item
        base: 'min-h-[48px] px-4 py-3 flex items-center transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // List item with border
        bordered: 'min-h-[48px] px-4 py-3 flex items-center border-b border-divino-500/10 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 hover:border-divino-500/20 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // List item with rounded corners
        rounded: 'min-h-[48px] px-4 py-3 flex items-center rounded-lg transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 hover:shadow-sm focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // List item with indent (for nested lists)
        indented: 'min-h-[48px] px-4 py-3 ml-6 flex items-center transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Selected/active list item
        active: 'min-h-[48px] px-4 py-3 flex items-center bg-divino-500/10 border-r-4 border-divino-500 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/15 focus:outline-none focus:bg-divino-500/20 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // List item with icon support
        withIcon: 'min-h-[48px] px-4 py-3 flex items-center space-x-3 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // List item with right arrow/chevron
        withArrow: 'min-h-[48px] px-4 py-3 flex items-center justify-between transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 hover:translate-x-1 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Disabled list item
        disabled: 'min-h-[48px] px-4 py-3 flex items-center cursor-not-allowed opacity-60 touch-manipulation'
      },
      
      // Select item interaction patterns (dropdowns, comboboxes)
      selectItem: {
        // Basic select option
        base: 'min-h-[44px] px-4 py-3 flex items-center transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Select option with icon
        withIcon: 'min-h-[44px] px-4 py-3 flex items-center space-x-3 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Select option with checkbox (multi-select)
        withCheckbox: 'min-h-[44px] px-4 py-3 flex items-center space-x-3 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Selected select option
        selected: 'min-h-[44px] px-4 py-3 flex items-center bg-divino-500/10 text-divino-700 font-medium transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/15 focus:outline-none focus:bg-divino-500/20 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Select option with badge/tag
        withBadge: 'min-h-[44px] px-4 py-3 flex items-center justify-between transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Disabled select option
        disabled: 'min-h-[44px] px-4 py-3 flex items-center cursor-not-allowed opacity-60 touch-manipulation text-gray-400',
        
        // Select option with description
        withDescription: 'min-h-[60px] px-4 py-3 flex flex-col justify-center transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1'
      },
      
      // Menu item interaction patterns (navigation, context menus)
      menuItem: {
        // Basic menu item
        base: 'min-h-[48px] px-4 py-3 flex items-center transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Menu item with icon
        withIcon: 'min-h-[48px] px-4 py-3 flex items-center space-x-3 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Menu item with shortcut key
        withShortcut: 'min-h-[48px] px-4 py-3 flex items-center justify-between transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Active/current menu item
        active: 'min-h-[48px] px-4 py-3 flex items-center bg-divino-500/10 text-divino-700 font-medium border-r-4 border-divino-500 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/15 focus:outline-none focus:bg-divino-500/20 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Menu item with submenu indicator
        withSubmenu: 'min-h-[48px] px-4 py-3 flex items-center justify-between transition-all duration-200 cursor-pointer touch-manipulation hover:bg-divino-500/5 hover:translate-x-1 focus:outline-none focus:bg-divino-500/10 focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-1',
        
        // Dangerous menu item (delete, remove, etc.)
        danger: 'min-h-[48px] px-4 py-3 flex items-center space-x-3 text-red-600 transition-all duration-200 cursor-pointer touch-manipulation hover:bg-red-50 hover:text-red-700 focus:outline-none focus:bg-red-100 focus:ring-2 focus:ring-red-500/50 focus:ring-offset-1',
        
        // Disabled menu item
        disabled: 'min-h-[48px] px-4 py-3 flex items-center cursor-not-allowed opacity-60 touch-manipulation text-gray-400',
        
        // Menu section header (non-interactive)
        header: 'min-h-[36px] px-4 py-2 flex items-center text-xs font-semibold text-divino-500/70 uppercase tracking-wider bg-divino-500/5 border-b border-divino-500/10'
      },
      
      // Common interaction utilities
      states: {
        // Hover state utility
        hover: 'hover:bg-divino-500/5 hover:shadow-md hover:border-divino-500/30 transition-all duration-200',
        
        // Focus state utility  
        focus: 'focus:outline-none focus:ring-2 focus:ring-divino-500/50 focus:ring-offset-2',
        
        // Active/pressed state utility
        active: 'active:scale-95 active:shadow-sm transition-transform duration-100',
        
        // Disabled state utility
        disabled: 'disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:transform-none',
        
        // Loading state utility
        loading: 'cursor-wait opacity-75 pointer-events-none',
        
        // Selected state utility
        selected: 'bg-divino-500/10 border-divino-500/40 text-divino-700 font-medium'
      },
      
      // Touch optimization utilities
      touchOptimized: {
        // Standard touch target (44px minimum)
        base: 'min-h-[44px] min-w-[44px] touch-manipulation',
        
        // Large touch target (48px)
        large: 'min-h-[48px] min-w-[48px] touch-manipulation',
        
        // Extra large touch target (56px)
        extraLarge: 'min-h-[56px] min-w-[56px] touch-manipulation',
        
        // Touch-friendly padding
        padding: 'px-4 py-3',
        largePadding: 'px-6 py-4',
        
        // Touch-friendly spacing
        spacing: 'space-x-3 space-y-3',
        
        // Touch feedback
        feedback: 'active:scale-95 active:opacity-75 transition-all duration-100'
      },

    // Layout Components - New standardized components
    layout: {
      // Dashboard page layout
      dashboardPage: {
        container: 'min-h-screen bg-gray-50',
        content: 'container mx-auto px-4 py-8',
        header: 'flex items-center justify-between mb-8',
        headerLeft: 'flex items-center gap-3',
        headerRight: 'flex items-center gap-3',
        contentArea: 'space-y-6'
      },

      // Page header component
      pageHeader: {
        container: 'mb-8',
        breadcrumbs: 'mb-4',
        breadcrumbList: 'flex items-center space-x-2 text-sm text-gray-500',
        breadcrumbItem: 'flex items-center',
        breadcrumbSeparator: 'w-4 h-4 mx-2',
        breadcrumbLink: 'hover:text-gray-700',
        breadcrumbCurrent: 'text-gray-900 font-medium',
        headerContent: 'flex items-center justify-between',
        headerLeft: 'flex items-center gap-3',
        headerRight: 'flex items-center gap-3',
        title: 'text-3xl font-bold text-gray-900 mb-1',
        subtitle: 'text-gray-600 text-lg',
        backButton: 'p-2 rounded-lg border border-navy-200 hover:bg-navy-50 transition-colors duration-200',
        backButtonIcon: 'w-5 h-5 text-navy-700'
      },

      // Dashboard stats grid
      statsGrid: {
        container: 'grid gap-6',
        columns2: 'grid-cols-1 md:grid-cols-2',
        columns3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
        columns4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
        statCard: 'p-6 hover:shadow-lg transition-shadow duration-200',
        statHeader: 'flex items-center justify-between mb-4',
        statIcon: 'text-2xl',
        statTrend: 'flex items-center text-sm',
        statTrendPositive: 'text-green-600',
        statTrendNegative: 'text-red-600',
        statContent: 'space-y-1',
        statValue: 'text-2xl font-bold text-gray-900',
        statLabel: 'text-sm font-medium text-gray-700',
        statDescription: 'text-xs text-gray-500 mt-1'
      },

      // Tab navigation
      tabNavigation: {
        container: 'mb-6',
        tabList: 'flex gap-2 overflow-x-auto scrollbar-hide',
        tab: 'px-4 py-2 rounded-xl border transition-all duration-200 font-medium text-sm',
        tabActive: 'bg-navy text-white border-navy shadow-sm',
        tabInactive: 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300',
        tabDisabled: 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed',
        tabContent: 'flex items-center gap-2',
        tabIcon: 'text-base',
        tabCount: 'ml-1 px-2 py-0.5 text-xs rounded-full',
        tabCountActive: 'bg-white/20 text-white',
        tabCountInactive: 'bg-gray-200 text-gray-600'
      }
    }
  }
};



 