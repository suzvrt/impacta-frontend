import { ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface PortalProps {
  children: ReactNode;
  target?: Element;
}

export const Portal = ({ children, target }: PortalProps) => {
  const portalRoot = useRef<Element | null>(null);

  useEffect(() => {
    // Use provided target or create/find portal root
    if (target) {
      portalRoot.current = target;
    } else {
      let portalElement = document.getElementById('portal-root');
      if (!portalElement) {
        portalElement = document.createElement('div');
        portalElement.id = 'portal-root';
        document.body.appendChild(portalElement);
      }
      portalRoot.current = portalElement;
    }
  }, [target]);

  if (!portalRoot.current) {
    return null;
  }

  return createPortal(children, portalRoot.current);
}; 