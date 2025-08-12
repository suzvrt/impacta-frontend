import { ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PortalProps {
  children: ReactNode;
  target?: Element;
}

export const Portal = ({ children, target }: PortalProps) => {
  const [portalRoot, setPortalRoot] = useState<Element | null>(null);

  useEffect(() => {
    // Use provided target or create/find portal root
    if (target) {
      setPortalRoot(target);
      return;
    }

    let portalElement = document.getElementById('portal-root');
    if (!portalElement) {
      portalElement = document.createElement('div');
      portalElement.id = 'portal-root';
      document.body.appendChild(portalElement);
    }
    setPortalRoot(portalElement);
  }, [target]);

  if (!portalRoot) {
    return null;
  }

  return createPortal(children, portalRoot);
};