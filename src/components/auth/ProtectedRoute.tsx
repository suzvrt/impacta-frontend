import { ReactNode, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { designSystem } from '../../styles/components';
import { systemSettingsApi } from '../../services/api';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const [maintenance, setMaintenance] = useState<{ enabled: boolean; message?: string | null; allowAdminBypass?: boolean } | null>(null);

  // Always register effects before any early returns to avoid violating React Hooks rules
  useEffect(() => {
    let mounted = true;
    (async () => {
      const settings = await systemSettingsApi.get();
      if (mounted && settings && settings.maintenanceEnabled) {
        setMaintenance({ enabled: true, message: settings.maintenanceMessage, allowAdminBypass: settings.allowAdminBypass });
      }
    })();
    return () => {
      mounted = false;
    };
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

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (maintenance?.enabled) {
    const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';
    const isAdminSettings = location.pathname.startsWith('/settings');
    // Always allow admins to access settings to toggle maintenance
    if (isAdmin && isAdminSettings) {
      return <>{children}</>;
    }
    // Otherwise allow admins only if bypass is enabled
    if (isAdmin && maintenance.allowAdminBypass) {
      return <>{children}</>;
    }
    return <Navigate to="/maintenance" state={{ message: maintenance.message }} replace />;
  }

  return <>{children}</>;
}; 