import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Badge component with different variants
 */
export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className,
  ...props
}) => {
  const variants = {
    default: 'bg-slate-700/50 text-slate-300 border-slate-600',
    primary: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
    success: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    danger: 'bg-red-500/20 text-red-400 border-red-500/30',
    info: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    outline: 'bg-transparent text-slate-400 border-slate-600',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border',
        'transition-colors duration-200',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

/**
 * Status Badge - Shows online/offline status
 */
export const StatusBadge = ({
  status = 'offline',
  showDot = true,
  className,
}) => {
  const statusColors = {
    online: 'bg-emerald-500',
    offline: 'bg-slate-500',
    busy: 'bg-red-500',
    away: 'bg-amber-500',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5',
        className
      )}
    >
      {showDot && (
        <span
          className={cn(
            'w-2 h-2 rounded-full',
            statusColors[status]
          )}
        />
      )}
      <span className="text-xs text-slate-400 capitalize">
        {status}
      </span>
    </span>
  );
};

export default Badge;

