import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with proper precedence
 * @param {...string} inputs - Class names to merge
 * @returns {string} Merged class names
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format relative time
 * @param {Date|number} date - Date to format
 * @returns {string} Relative time string
 */
export function formatRelativeTime(date) {
  if (!date) return 'Never';
  
  const now = new Date();
  const targetDate = date.toDate ? date.toDate() : new Date(date);
  const diffMs = now - targetDate;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffSecs < 60) return 'Just now';
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  
  return targetDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: targetDate.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

/**
 * Generate random gradient for document placeholders
 * @returns {string} Gradient CSS class
 */
export function getRandomGradient() {
  const gradients = [
    'from-rose-500/20 to-orange-500/20',
    'from-emerald-500/20 to-teal-500/20',
    'from-blue-500/20 to-cyan-500/20',
    'from-purple-500/20 to-pink-500/20',
    'from-amber-500/20 to-yellow-500/20',
    'from-indigo-500/20 to-violet-500/20',
  ];
  return gradients[Math.floor(Math.random() * gradients.length)];
}

/**
 * Get initials from name or email
 * @param {string} name - Name or email
 * @returns {string} Initials (max 2 characters)
 */
export function getInitials(name) {
  if (!name) return '?';
  const emailMatch = name.match(/^([^@]+)@/);
  const cleanName = emailMatch ? emailMatch[1] : name;
  return cleanName
    .split(/[\s._-]/)
    .map(part => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

