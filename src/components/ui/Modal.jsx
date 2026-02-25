import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { X } from 'lucide-react';

/**
 * Modal component with glassmorphic styling
 */
export const Modal = ({
  isOpen,
  onClose,
  children,
  className,
  size = 'md',
  showClose = true,
}) => {
  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-4xl',
  };

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className={cn(
        'fixed inset-0 z-50',
        'flex items-center justify-center',
        'bg-black/60 backdrop-blur-sm',
        'animate-fade-in'
      )}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={cn(
          'w-full mx-4 relative',
          'bg-slate-800/90 backdrop-blur-2xl',
          'border border-white/10',
          'rounded-2xl',
          'shadow-2xl shadow-black/40',
          'animate-scale-in',
          sizes[size],
          className
        )}
      >
        {showClose && (
          <button
            onClick={onClose}
            className={cn(
              'absolute top-4 right-4',
              'p-2 rounded-lg',
              'text-slate-400 hover:text-white',
              'hover:bg-white/5',
              'transition-colors duration-200'
            )}
          >
            <X className="w-5 h-5" />
          </button>
        )}
        {children}
      </div>
    </div>,
    document.body
  );
};

/**
 * Modal Header
 */
export const ModalHeader = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn('px-6 pt-6 pb-2', className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Modal Body
 */
export const ModalBody = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn('px-6 py-4', className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Modal Footer
 */
export const ModalFooter = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'px-6 pb-6 pt-4',
        'flex items-center justify-end gap-3',
        'border-t border-white/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Modal;

