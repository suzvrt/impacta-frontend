import { useEffect, useRef, useState, useCallback } from 'react';
import { tokenManager } from '../services/authApi';
import { getSessionConfig } from '../config/session';

interface SessionTimeoutConfig {
  timeoutMinutes?: number;
  warningMinutes?: number;
  onSessionExpired?: () => void;
  onWarning?: (timeLeft: number) => void;
}

export const useSessionTimeout = (config: SessionTimeoutConfig = {}) => {
  const sessionConfig = getSessionConfig();
  const {
    warningMinutes = sessionConfig.WARNING_MINUTES,
    onSessionExpired,
    onWarning
  } = config;

  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const warningRef = useRef<NodeJS.Timeout | null>(null);

  // Update activity timestamp
  const updateActivity = useCallback(() => {
    tokenManager.updateLastActivity();
    setShowWarning(false);
  }, []);

  // Check session status
  const checkSession = useCallback(() => {
    if (!tokenManager.getToken()) {
      return; // No active session
    }

    const timeUntilExpiry = tokenManager.getTimeUntilExpiry();
    
    if (timeUntilExpiry <= 0) {
      // Session expired
      clearInterval(intervalRef.current!);
      clearTimeout(warningRef.current!);
      tokenManager.removeTokens();
      onSessionExpired?.();
      return;
    }

    const warningTimeMs = warningMinutes * 60 * 1000;
    
    if (timeUntilExpiry <= warningTimeMs && !showWarning) {
      // Show warning
      setShowWarning(true);
      setTimeLeft(Math.ceil(timeUntilExpiry / 1000));
      onWarning?.(Math.ceil(timeUntilExpiry / 1000));
    } else if (timeUntilExpiry > warningTimeMs) {
      setShowWarning(false);
    }
  }, [warningMinutes, showWarning, onSessionExpired, onWarning]);

  // Extend session
  const extendSession = useCallback(() => {
    tokenManager.extendSession();
    setShowWarning(false);
  }, []);

  // Set up activity listeners
  useEffect(() => {
    const handleActivity = () => {
      updateActivity();
    };

    // Update activity on user interactions
    const events = sessionConfig.ACTIVITY_EVENTS;

    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Handle visibility changes (important for mobile/iOS background tabs)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        // Tab became visible - check session immediately and update activity
        updateActivity();
        checkSession();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initial activity update
    updateActivity();

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [updateActivity, checkSession]);

  // Set up session monitoring
  useEffect(() => {
    // Check session based on configuration
    const checkInterval = sessionConfig.CHECK_INTERVAL_SECONDS * 1000;
    intervalRef.current = setInterval(checkSession, checkInterval);
    
    // Initial check
    checkSession();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (warningRef.current) {
        clearTimeout(warningRef.current);
      }
    };
  }, [checkSession]);

  // Update time left when warning is shown
  useEffect(() => {
    if (showWarning) {
      const updateTimeLeft = () => {
        const timeUntilExpiry = tokenManager.getTimeUntilExpiry();
        if (timeUntilExpiry <= 0) {
          setShowWarning(false);
          return;
        }
        setTimeLeft(Math.ceil(timeUntilExpiry / 1000));
      };

      // Update based on configuration when warning is shown
      const updateInterval = sessionConfig.WARNING_UPDATE_INTERVAL_SECONDS * 1000;
      const timer = setInterval(updateTimeLeft, updateInterval);
      return () => clearInterval(timer);
    }
  }, [showWarning]);

  return {
    showWarning,
    timeLeft,
    extendSession,
    updateActivity
  };
}; 