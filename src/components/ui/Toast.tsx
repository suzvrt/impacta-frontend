import React, { useState, useEffect } from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

export interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({
  id,
  type,
  title,
  message,
  duration = 5000,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => handleClose(), duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => onClose(id), 300); // Wait for exit animation
  };

  const getIcon = () => {
    const iconClass = "w-5 h-5";
    switch (type) {
      case 'success':
        return <CheckCircleIcon className={iconClass} />;
      case 'error':
        return <XCircleIcon className={iconClass} />;
      case 'warning':
        return <ExclamationTriangleIcon className={iconClass} />;
      case 'info':
        return <InformationCircleIcon className={iconClass} />;
    }
  };

  const getColorClasses = () => {
    switch (type) {
      case 'success':
        return 'bg-white border-l-4 border-green-500 shadow-xl';
      case 'error':
        return 'bg-white border-l-4 border-red-500 shadow-xl';
      case 'warning':
        return 'bg-white border-l-4 border-yellow-500 shadow-xl';
      case 'info':
        return 'bg-white border-l-4 border-blue-500 shadow-xl';
    }
  };

  const getIconContainerClasses = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 text-green-600';
      case 'error':
        return 'bg-red-50 text-red-600';
      case 'warning':
        return 'bg-yellow-50 text-yellow-600';
      case 'info':
        return 'bg-blue-50 text-blue-600';
    }
  };

  const getTitleColorClasses = () => {
    switch (type) {
      case 'success':
        return 'text-green-900';
      case 'error':
        return 'text-red-900';
      case 'warning':
        return 'text-yellow-900';
      case 'info':
        return 'text-blue-900';
    }
  };

  return (
    <div
      className={`
        max-w-md w-full pointer-events-auto
        transform transition-all duration-300 ease-out
        ${isVisible && !isExiting 
          ? 'translate-x-0 opacity-100 scale-100' 
          : 'translate-x-full opacity-0 scale-95'
        }
      `}
    >
      <div className={`
        ${getColorClasses()}
        rounded-lg p-4
        backdrop-blur-sm
        hover:shadow-2xl transition-shadow duration-200
      `}>
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 ${getIconContainerClasses()} rounded-full p-2`}>
            {getIcon()}
          </div>
          
          <div className="flex-1 min-w-0 pt-0.5">
            <h4 className={`text-sm font-semibold mb-1 ${getTitleColorClasses()}`}>
              {title}
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              {message}
            </p>
          </div>
          
          <button
            onClick={handleClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors duration-200 rounded-lg p-1 hover:bg-gray-100"
            aria-label="Fechar notificação"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        
        {/* Progress bar */}
        {duration > 0 && (
          <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full ${
                type === 'success' ? 'bg-green-500' :
                type === 'error' ? 'bg-red-500' :
                type === 'warning' ? 'bg-yellow-500' :
                'bg-blue-500'
              }`}
              style={{
                animation: `shrink ${duration}ms linear forwards`
              }}
            />
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  );
};
