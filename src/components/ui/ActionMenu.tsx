import React, { useState, useRef, useEffect } from 'react';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import { Portal } from '../common';

export interface ActionMenuItem {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'danger';
  disabled?: boolean;
  hidden?: boolean;
}

interface ActionMenuProps {
  items: ActionMenuItem[];
  position?: 'top' | 'bottom';
}

export const ActionMenu: React.FC<ActionMenuProps> = ({ items, position = 'top' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [pointerOffset, setPointerOffset] = useState(50); // % from left
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const visibleItems = items.filter(item => !item.hidden);
  
  if (visibleItems.length === 0) {
    return null;
  }

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      
      // First render menu off-screen to measure actual width
      // For now, estimate conservatively
      // Each button: icon (16px) + gap (8px) + text (~60-80px) + padding (24px) = ~110px per button
      const estimatedItemWidth = 110;
      const menuPadding = 16; // px-2 py-2
      const gap = 4; // gap-1
      const estimatedWidth = (estimatedItemWidth * visibleItems.length) + ((visibleItems.length - 1) * gap) + menuPadding;
      
      const menuHeight = 56; // Approximate height
      
      let top = position === 'top' 
        ? rect.top - menuHeight - 8  // 8px gap
        : rect.bottom + 8;
      
      // Calculate trigger center position (absolute position on screen)
      const triggerCenter = rect.left + (rect.width / 2);
      
      // Try to center menu horizontally relative to trigger
      let left = triggerCenter - (estimatedWidth / 2);
      
      // Only adjust if actually going off-screen (with some margin)
      const screenPadding = 16;
      
      if (left < screenPadding) {
        left = screenPadding;
      } else if (left + estimatedWidth > window.innerWidth - screenPadding) {
        left = window.innerWidth - estimatedWidth - screenPadding;
      }
      
      // Calculate pointer position: where is the trigger center relative to the menu?
      // triggerCenter is absolute position, left is absolute position of menu start
      const pointerPixels = triggerCenter - left;
      const pointerPercentage = (pointerPixels / estimatedWidth) * 100;
      
      // Adjust vertical position if would go off-screen
      if (top < screenPadding) {
        top = rect.bottom + 8; // Switch to bottom
      }
      
      setMenuPosition({ top, left });
      setPointerOffset(Math.max(8, Math.min(92, pointerPercentage))); // Clamp to keep pointer visible
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    // Small delay before closing to allow moving to menu
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleMenuMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleMenuMouseLeave = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Inject CSS animations */}
      <style>{`
        @keyframes menuSlideIn {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes buttonSlideIn {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200 relative z-10"
        aria-label="Abrir menu de ações"
        aria-expanded={isOpen}
      >
        <EllipsisHorizontalIcon className="w-5 h-5" />
      </button>

      {/* Floating Menu - Rendered via Portal */}
      {isOpen && (
        <Portal>
          <div
            ref={menuRef}
            onMouseEnter={handleMenuMouseEnter}
            onMouseLeave={handleMenuMouseLeave}
            style={{
              position: 'fixed',
              top: `${menuPosition.top}px`,
              left: `${menuPosition.left}px`,
              animation: 'menuSlideIn 0.2s ease-out forwards'
            }}
            className={`
              z-40
              flex items-center gap-1 px-2 py-2
              bg-white rounded-lg shadow-xl border border-gray-200
              whitespace-nowrap
            `}
          >
            {/* Triangle Pointer */}
            <div 
              style={{ left: `${pointerOffset}%` }}
              className={`
                absolute transform -translate-x-1/2
                ${position === 'top' ? '-bottom-1' : '-top-1'}
                w-2 h-2 bg-white border-gray-200 rotate-45
                ${position === 'top' ? 'border-r border-b' : 'border-l border-t'}
              `}
            />

            {/* Action Buttons */}
            {visibleItems.map((item, index) => {
              const variantClasses = item.variant === 'danger'
                ? 'text-red-600 hover:bg-red-50 hover:text-red-700'
                : 'text-gray-700 hover:bg-gray-100 hover:text-navy-600';

              // Calculate staggered delay for cascade effect
              const animationDelay = `${0.1 + (index * 0.05)}s`;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                    item.onClick();
                  }}
                  disabled={item.disabled}
                  style={{
                    animation: `buttonSlideIn 0.3s ease-out forwards`,
                    animationDelay: animationDelay
                  }}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-md
                    transition-colors duration-200
                    ${variantClasses}
                    ${item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                    relative
                    opacity-0
                  `}
                  title={item.label}
                >
                  <span className="w-4 h-4">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </Portal>
      )}
    </>
  );
};

export default ActionMenu;

