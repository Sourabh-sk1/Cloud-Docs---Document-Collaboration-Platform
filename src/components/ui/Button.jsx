import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

/**
 * Primary Button - Gradient background with glow effect
 */
export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  ...props
}, ref) => {
  const variants = {
    primary: `
      bg-gradient-to-r from-indigo-500 via-primary-500 to-violet-600
      text-white font-semibold
      shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40
      hover:scale-[1.02] active:scale-[0.98]
      focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900
    `,
    secondary: `
      bg-white/10 backdrop-blur-sm
      text-white font-medium
      border border-white/20
      hover:bg-white/20 hover:border-white/30
      active:scale-[0.98]
    `,
    ghost: `
      bg-transparent
      text-slate-300 font-medium
      hover:bg-white/5 hover:text-white
      active:scale-[0.98]
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-rose-600
      text-white font-semibold
      shadow-lg shadow-red-500/25 hover:shadow-red-500/40
      hover:scale-[1.02] active:scale-[0.98]
      focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-900
    `,
    outline: `
      bg-transparent
      text-primary-400 font-medium
      border border-primary-500/50
      hover:bg-primary-500/10 hover:border-primary-500
      active:scale-[0.98]
    `,
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-5 py-2.5 text-sm rounded-xl',
    lg: 'px-6 py-3 text-base rounded-xl',
    icon: 'p-2.5 rounded-lg',
  };

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'transition-all duration-200 ease-out',
        'focus:outline-none focus:ring-offset-2 focus:ring-offset-slate-900',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;

