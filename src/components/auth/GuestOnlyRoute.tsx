import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { ROLE_CONFIGS } from '../../interfaces/Auth';
import { useAuth } from './AuthContext';

interface GuestOnlyRouteProps {
  children: ReactNode;
}

export const GuestOnlyRoute = ({ children }: GuestOnlyRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="text-primary-700">Carregando...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated && user) {
    // Redirect authenticated users to their appropriate dashboard
    const redirectPath = ROLE_CONFIGS[user.role]?.redirectPath || '/projects';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
}; 