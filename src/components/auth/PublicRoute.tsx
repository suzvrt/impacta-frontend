import { ReactNode, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { systemSettingsApi } from '../../services/api';

interface PublicRouteProps {
  children: ReactNode;
}

/**
 * PublicRoute allows access to public pages regardless of authentication status.
 * Used for pages like landing, login, and registration that should be accessible to everyone.
 */
export const PublicRoute = ({ children }: PublicRouteProps) => {
  const location = useLocation();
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

  // Allow the maintenance and login pages to render
  if (
    maintenance?.enabled &&
    location.pathname !== '/maintenance' &&
    location.pathname !== '/login'
  ) {
    return <Navigate to="/maintenance" state={{ message: maintenance.message }} replace />;
  }

  return <>{children}</>;
};