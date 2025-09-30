import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteTransitionProps {
  children: React.ReactNode;
}

export const RouteTransition: React.FC<RouteTransitionProps> = ({
  children
}) => {
  const location = useLocation();
  const [key, setKey] = useState(0);

  useEffect(() => {
    // Force re-render when route changes to trigger smooth transition
    setKey(prev => prev + 1);
  }, [location.pathname]);

  return (
    <div 
      key={key}
      className="transition-opacity duration-200 ease-out animate-fade-in"
    >
      {children}
    </div>
  );
};
