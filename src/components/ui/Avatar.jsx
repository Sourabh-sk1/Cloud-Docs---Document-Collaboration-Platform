import React from 'react';
import { cn, getInitials } from '../../utils/cn';

/**
 * Avatar component with gradient background
 */
export const Avatar = ({
  src,
  alt,
  name,
  size = 'md',
  className,
  showFallback = false,
  ...props
}) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  const [imageError, setImageError] = React.useState(false);

  const initials = getInitials(name || alt);
  
  // Generate a consistent color based on the name
  const getGradient = (name) => {
    const colors = [
      'from-rose-500 to-orange-500',
      'from-emerald-500 to-teal-500',
      'from-blue-500 to-cyan-500',
      'from-purple-500 to-pink-500',
      'from-amber-500 to-yellow-500',
      'from-indigo-500 to-violet-500',
    ];
    const index = name ? name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) : 0;
    return colors[index % colors.length];
  };

  if (src && !imageError) {
    return (
      <img
        src={src}
        alt={alt || name}
        className={cn(
          'rounded-full object-cover',
          sizes[size],
          className
        )}
        onError={() => setImageError(true)}
        {...props}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center',
        'bg-gradient-to-br',
        getGradient(name),
        'text-white font-semibold',
        sizes[size],
        className
      )}
      {...props}
    >
      {initials}
    </div>
  );
};

/**
 * Avatar Group - Display multiple avatars stacked
 */
export const AvatarGroup = ({
  avatars,
  max = 4,
  size = 'sm',
  className,
}) => {
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = avatars.length - max;

  return (
    <div className={cn('flex -space-x-3', className)}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar
          key={avatar.id || index}
          src={avatar.photoURL}
          name={avatar.displayName || avatar.email}
          size={size}
          className="ring-2 ring-slate-800"
        />
      ))}
      {remainingCount > 0 && (
        <div
          className={cn(
            'rounded-full flex items-center justify-center',
            'bg-slate-700 text-white font-medium',
            size === 'sm' && 'w-8 h-8 text-xs',
            size === 'md' && 'w-10 h-10 text-sm',
            size === 'lg' && 'w-12 h-12 text-base',
            'ring-2 ring-slate-800'
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

export default Avatar;

