import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { designSystem } from '../../styles/components';

export interface DropdownMenuItem {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'danger' | 'warning';
  icon?: React.ReactNode;
}

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownMenuItem[];
  position?: 'left' | 'right';
  className?: string;
  onOpenChange?: (isOpen: boolean) => void;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({
  trigger,
  items,
  position = 'right',
  className = '',
  onOpenChange
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    onOpenChange?.(newIsOpen);
  };

  const handleItemClick = (item: DropdownMenuItem) => {
    if (!item.disabled) {
      item.onClick();
      setIsOpen(false);
      onOpenChange?.(false);
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      triggerRef.current && 
      !triggerRef.current.contains(event.target as Node) &&
      menuRef.current &&
      !menuRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
      onOpenChange?.(false);
    }
  };

  const updateMenuPosition = () => {
    if (!triggerRef.current || !menuRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let top = triggerRect.bottom + 8; // 8px gap
    let left = position === 'right' ? triggerRect.right - menuRect.width : triggerRect.left;

    // Adjust horizontal position if menu would overflow
    if (left < 8) {
      left = 8; // 8px margin from viewport edge
    } else if (left + menuRect.width > viewportWidth - 8) {
      left = viewportWidth - menuRect.width - 8;
    }

    // Adjust vertical position if menu would overflow below
    if (top + menuRect.height > viewportHeight - 8) {
      top = triggerRect.top - menuRect.height - 8; // Show above trigger
    }

    setMenuPosition({ top, left });
  };

  useEffect(() => {
    if (isOpen) {
      updateMenuPosition();
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('resize', updateMenuPosition);
      window.addEventListener('scroll', updateMenuPosition);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', updateMenuPosition);
      window.removeEventListener('scroll', updateMenuPosition);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', updateMenuPosition);
      window.removeEventListener('scroll', updateMenuPosition);
    };
  }, [isOpen]);

  const getItemStyles = (item: DropdownMenuItem) => {
    const baseStyles = designSystem.dropdown.menuItem;
    const variantStyles = designSystem.dropdown.menuItemVariants[item.variant || 'default'];
    const disabledStyles = item.disabled ? designSystem.dropdown.menuItemDisabled : '';
    
    return `${baseStyles} ${variantStyles} ${disabledStyles}`.trim();
  };

  return (
    <div className={`relative ${className}`} ref={triggerRef}>
      <div onClick={handleToggle} className="cursor-pointer">
        {trigger}
      </div>
      
      {isOpen && createPortal(
        <div 
          ref={menuRef}
          className={`fixed ${designSystem.dropdown.menu}`}
          style={{
            top: `${menuPosition.top}px`,
            left: `${menuPosition.left}px`,
          }}
          role="menu"
          aria-orientation="vertical"
        >
          {items.map((item, index) => (
            <button
              key={index}
              className={getItemStyles(item)}
              onClick={() => handleItemClick(item)}
              disabled={item.disabled}
              role="menuitem"
            >
              {item.icon && (
                <span className="mr-2 flex-shrink-0">
                  {item.icon}
                </span>
              )}
              <span className="flex-1 text-left">{item.label}</span>
            </button>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
};

export default DropdownMenu;
