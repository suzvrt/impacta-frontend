import { ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { authService, tokenManager } from '../../services/authApi';
import { Alert } from '../ui/Alert';

interface AdminOnlyRouteProps {
  children: ReactNode;
  allowedRoles?: ('admin' | 'super_admin')[];
}

export const AdminOnlyRoute = ({ 
  children, 
  allowedRoles = ['admin', 'super_admin'] 
}: AdminOnlyRouteProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [debugInfo, setDebugInfo] = useState<string>('');

  useEffect(() => {
    const checkAuth = () => {
      try {
        const authenticated = authService.isAuthenticated();
        const userData = tokenManager.getUserData();
        
        // Create debug information
        const debug = `Auth: ${authenticated}, User: ${userData ? 'exists' : 'null'}, Role: ${userData?.role || 'none'}`;
        setDebugInfo(debug);
        
        setIsAuthenticated(authenticated);
        
        if (authenticated && userData && userData.role) {
          const userRole = userData.role.toLowerCase();
          const hasAccess = allowedRoles.some(role => role.toLowerCase() === userRole);
          setHasPermission(hasAccess);
          console.log('AdminOnlyRoute: User role:', userRole, 'Has access:', hasAccess);
        } else {
          setHasPermission(false);
          console.log('AdminOnlyRoute: No user data or not authenticated');
        }
      } catch (error) {
        console.error('AdminOnlyRoute auth check error:', error);
        setIsAuthenticated(false);
        setHasPermission(false);
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, [allowedRoles]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="text-primary-700">Verificando permissões...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasPermission) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <Alert 
            variant="error" 
            title="Acesso Negado"
          >
            Você não tem permissão para acessar esta página. Apenas administradores podem gerenciar a moderação de projetos.
            <br />
            <br />
            <small className="text-xs text-gray-500">Debug: {debugInfo}</small>
          </Alert>
          <div className="mt-6 text-center">
            <button
              onClick={() => window.history.back()}
              className="text-primary-600 hover:text-primary-500 font-medium"
            >
              ← Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}; 