import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Glassmorphic Card component
 */
export const Card = ({
  children,
  className,
  hover = true,
  padding = 'md',
  ...props
}) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'bg-slate-800/40 backdrop-blur-xl',
        'border border-white/10',
        'rounded-2xl',
        'shadow-xl shadow-black/20',
        hover && 'hover:border-white/20 hover:shadow-2xl hover:shadow-black/30',
        hover && 'transition-all duration-300',
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Card Header
 */
export const CardHeader = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn('mb-4', className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Card Title
 */
export const CardTitle = ({
  children,
  className,
  ...props
}) => {
  return (
    <h3
      className={cn('text-lg font-semibold text-white', className)}
      {...props}
    >
      {children}
    </h3>
  );
};

/**
 * Card Description
 */
export const CardDescription = ({
  children,
  className,
  ...props
}) => {
  return (
    <p
      className={cn('text-sm text-slate-400 mt-1', className)}
      {...props}
    >
      {children}
    </p>
  );
};

/**
 * Card Content
 */
export const CardContent = ({
  children,
  className,
  ...props
}) => {
  return (
    <div className={cn(className)} {...props}>
      {children}
    </div>
  );
};

/**
 * Card Footer
 */
export const CardFooter = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn('mt-4 pt-4 border-t border-white/10', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

