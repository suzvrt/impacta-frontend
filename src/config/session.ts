// Session timeout configuration
export const SESSION_CONFIG = {
  // Session timeout in minutes (30 minutes default)
  TIMEOUT_MINUTES: 30,
  
  // Warning shown X minutes before session expires (5 minutes default)
  WARNING_MINUTES: 5,
  
  // Check session status every X seconds (30 seconds default)
  CHECK_INTERVAL_SECONDS: 30,
  
  // Update time left every X seconds when warning is shown (1 second default)
  WARNING_UPDATE_INTERVAL_SECONDS: 1,
  
  // Activity events to monitor
  ACTIVITY_EVENTS: [
    'mousedown',
    'mousemove', 
    'keypress',
    'scroll',
    'touchstart',
    'click'
  ] as const
} as const;

// Environment-specific overrides
export const getSessionConfig = () => {
  // You can override these values based on environment variables
  const timeoutMinutes = process.env.REACT_APP_SESSION_TIMEOUT_MINUTES 
    ? parseInt(process.env.REACT_APP_SESSION_TIMEOUT_MINUTES, 10)
    : SESSION_CONFIG.TIMEOUT_MINUTES;
    
  const warningMinutes = process.env.REACT_APP_SESSION_WARNING_MINUTES
    ? parseInt(process.env.REACT_APP_SESSION_WARNING_MINUTES, 10)
    : SESSION_CONFIG.WARNING_MINUTES;

  return {
    ...SESSION_CONFIG,
    TIMEOUT_MINUTES: timeoutMinutes,
    WARNING_MINUTES: warningMinutes
  };
}; 