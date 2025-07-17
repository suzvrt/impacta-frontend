import { ReactNode } from 'react';

interface PublicRouteProps {
  children: ReactNode;
}

/**
 * PublicRoute allows access to public pages regardless of authentication status.
 * Used for pages like landing, login, and registration that should be accessible to everyone.
 */
export const PublicRoute = ({ children }: PublicRouteProps) => {
  return <>{children}</>;
}; 