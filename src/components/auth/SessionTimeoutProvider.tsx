import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionTimeout } from '../../hooks/useSessionTimeout';
import { SessionTimeoutModal } from '../modals/SessionTimeoutModal';
import { authService } from '../../services/authApi';
import { getSessionConfig } from '../../config/session';

interface SessionTimeoutProviderProps {
  children: React.ReactNode;
}

export const SessionTimeoutProvider: React.FC<SessionTimeoutProviderProps> = ({ children }) => {
  const navigate = useNavigate();

  const handleSessionExpired = () => {
    // Clear all auth data and redirect to login
    authService.logout().catch(console.error);
    navigate('/login', { replace: true });
  };

  const handleLogout = () => {
    // User chose to logout
    authService.logout().catch(console.error);
    navigate('/login', { replace: true });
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