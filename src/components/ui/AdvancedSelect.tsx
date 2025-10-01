import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { designSystem } from '../../styles/components';

interface AdvancedSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  placeholder?: string;
  className?: string;
}

interface SelectTriggerProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  isOpen?: boolean;
  selectedLabel?: string;
}

interface SelectContentProps {
  children: React.ReactNode;
  className?: string;
  onItemClick?: (value: string, label: string) => void;
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

interface SelectValueProps {
  placeholder?: string;
}

export const AdvancedSelect: React.FC<AdvancedSelectProps> = ({
  onValueChange,
  children,
  placeholder,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleItemClick = (itemValue: string, itemLabel: string) => {
    onValueChange(itemValue);
    setSelectedLabel(itemLabel);
    setIsOpen(false);
  };

  return (
    <div ref={selectRef} className={`relative ${className}`}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          if (child.type === SelectTrigger) {
            return React.cloneElement(child as React.ReactElement<SelectTriggerProps>, {
              onClick: () => setIsOpen(!isOpen),
              isOpen,
              selectedLabel: selectedLabel || placeholder,
            });
          }
          if (child.type === SelectContent && isOpen) {
            return React.cloneElement(child as React.ReactElement<SelectContentProps>, {
              onItemClick: handleItemClick,
            });
          }
        }
        return child;
      })}
    </div>
  );
};

export const SelectTrigger: React.FC<SelectTriggerProps> = ({ 
  className = '', 
  onClick, 
  isOpen, 
  selectedLabel 
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${designSystem.select.base} ${className} flex items-center justify-between`}
    >
      <span>{selectedLabel}</span>
      <ChevronDownIcon 
        className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        aria-hidden="true"
      />
    </button>
  );
};

export const SelectContent: React.FC<SelectContentProps> = ({ 
  children, 
  className = '',
  onItemClick 
}) => {
  return (
    <div className={`absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg ${className}`}>
      <div className="py-1">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && child.type === SelectItem) {
            return React.cloneElement(child as React.ReactElement<SelectItemProps>, {
              onClick: () => {
                if (onItemClick && (child.props as any).value && (child.props as any).children) {
                  onItemClick((child.props as any).value, (child.props as any).children.toString());
                }
              },
            });
          }
          return child;
        })}
      </div>
    </div>
  );
};

export const SelectItem: React.FC<SelectItemProps> = ({ 
  children, 
  className = '',
  onClick 
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${className}`}
    >
      {children}
    </button>
  );
};

export const SelectValue: React.FC<SelectValueProps> = ({ placeholder }) => {
  return <span>{placeholder}</span>;
};
