import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionTimeout } from '../../hooks/useSessionTimeout';
import { SessionTimeoutModal } from '../modals/SessionTimeoutModal';
import { useAuth } from './AuthContext';
import { getSessionConfig } from '../../config/session';

interface SessionTimeoutProviderProps {
  children: React.ReactNode;
}

export const SessionTimeoutProvider: React.FC<SessionTimeoutProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleSessionExpired = async () => {
    // Clear all auth data and redirect to login
    try {
      await logout();
    } catch (error) {
      console.error('Session expired logout failed:', error);
      // If logout fails, still navigate to login
      navigate('/login', { replace: true });
    }
  };

  const handleLogout = async () => {
    // User chose to logout
    try {
      await logout();
    } catch (error) {
      console.error('User logout failed:', error);
      // If logout fails, still navigate to login
      navigate('/login', { replace: true });
    }
  };

  const sessionConfig = getSessionConfig();
  const { showWarning, timeLeft, extendSession } = useSessionTimeout({
    timeoutMinutes: sessionConfig.TIMEOUT_MINUTES,
    warningMinutes: sessionConfig.WARNING_MINUTES,
    onSessionExpired: handleSessionExpired,
    onWarning: (timeLeft) => {
      console.log(`Session warning: ${timeLeft} seconds left`);
    }
  });

  return (
    <>
      {children}
      <SessionTimeoutModal
        isOpen={showWarning}
        timeLeft={timeLeft}
        onExtend={extendSession}
        onLogout={handleLogout}
      />
    </>
  );
}; 