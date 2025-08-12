import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { designSystem } from '../../styles/components';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className={designSystem.loading.pageContainer}>
        <div className={designSystem.loading.cardMinimal}>
          <div className={designSystem.loading.container}>
            <div className={designSystem.loading.spinner}></div>
            <span className={designSystem.loading.text}>Verificando autenticação...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}; 