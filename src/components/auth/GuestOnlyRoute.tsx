import { ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ROLE_CONFIGS } from '../../interfaces/Auth';
import { useAuth } from './AuthContext';
import { designSystem } from '../../styles/components';
import { systemSettingsApi } from '../../services/api';

interface GuestOnlyRouteProps {
  children: ReactNode;
}

export const GuestOnlyRoute = ({ children }: GuestOnlyRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [maintenance, setMaintenance] = useState<{ enabled: boolean; message?: string | null } | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const settings = await systemSettingsApi.get();
      if (mounted && settings && settings.maintenanceEnabled) {
        setMaintenance({ enabled: true, message: settings.maintenanceMessage });
      }
    })();
    return () => { mounted = false; };
  }, []);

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

  if (isAuthenticated && user) {
    // Redirect authenticated users to their appropriate dashboard
    const redirectPath = ROLE_CONFIGS[user.role]?.redirectPath || '/projects';
    return <Navigate to={redirectPath} replace />;
  }

  if (maintenance?.enabled) {
    return <Navigate to="/maintenance" state={{ message: maintenance.message }} replace />;
  }

  return <>{children}</>;
}; 