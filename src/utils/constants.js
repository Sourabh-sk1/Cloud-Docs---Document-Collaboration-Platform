// Document Roles
export const DOCUMENT_ROLES = {
  OWNER: 'owner',
  EDITOR: 'editor',
  VIEWER: 'viewer'
};

// Activity Types
export const ACTIVITY_TYPES = {
  CREATED: 'created',
  UPDATED: 'updated',
  SHARED: 'shared',
  DELETED: 'deleted'
};

// Share Settings
export const SHARE_SETTINGS = {
  LINK_SHARING: 'linkSharing',
  LINK_ROLE: 'linkRole'
};

// Toast Messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_ERROR: 'Login failed. Please try again.',
  SIGNUP_SUCCESS: 'Account created successfully!',
  SIGNUP_ERROR: 'Sign up failed. Please try again.',
  DOCUMENT_CREATED: 'Document created successfully!',
  DOCUMENT_DELETED: 'Document deleted successfully!',
  DOCUMENT_SAVED: 'Document saved',
  DOCUMENT_SAVE_ERROR: 'Failed to save document',
  COLLABORATOR_ADDED: 'Collaborator added successfully!',
  COLLABORATOR_REMOVED: 'Collaborator removed',
  LINK_SHARING_ENABLED: 'Link sharing enabled',
  LINK_SHARING_DISABLED: 'Link sharing disabled',
  LINK_COPIED: 'Link copied to clipboard'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  DOCUMENT_NOT_FOUND: 'Document not found',
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: 'Password must be at least 6 characters',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  REQUIRED_FIELD: 'This field is required'
};

// File Size Limits
export const FILE_LIMITS = {
  MAX_DOCUMENT_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_TITLE_LENGTH: 100,
  MAX_CONTENT_LENGTH: 1000000 // 1MB
};

// UI Constants
export const UI_CONSTANTS = {
  AUTO_SAVE_DELAY: 2000, // 2 seconds
  TOAST_DURATION: 4000,
  MODAL_ANIMATION_DURATION: 200,
  DEBOUNCE_DELAY: 300
};

// Colors
export const COLORS = {
  PRIMARY: '#3b82f6',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  GRAY: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827'
  }
};

// Breakpoints
export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
  '2XL': '1536px'
};
