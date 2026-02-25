import { validateEmail, validatePassword, validateRequired } from './helpers';

// Document validation
export const validateDocumentTitle = (title) => {
  if (!validateRequired(title)) {
    return 'Document title is required';
  }
  
  if (title.length > 100) {
    return 'Document title must be less than 100 characters';
  }
  
  return null;
};

export const validateDocumentContent = (content) => {
  if (content && content.length > 1000000) {
    return 'Document content is too large';
  }
  
  return null;
};

// User validation
export const validateSignupForm = (formData) => {
  const errors = {};
  
  // Display name validation
  if (!validateRequired(formData.displayName)) {
    errors.displayName = 'Display name is required';
  } else if (formData.displayName.length > 50) {
    errors.displayName = 'Display name must be less than 50 characters';
  }
  
  // Email validation
  if (!validateRequired(formData.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  // Password validation
  if (!validateRequired(formData.password)) {
    errors.password = 'Password is required';
  } else if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 6 characters long';
  }
  
  // Confirm password validation
  if (!validateRequired(formData.confirmPassword)) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateLoginForm = (formData) => {
  const errors = {};
  
  if (!validateRequired(formData.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!validateRequired(formData.password)) {
    errors.password = 'Password is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Collaborator validation
export const validateCollaboratorEmail = (email, existingCollaborators) => {
  if (!validateRequired(email)) {
    return 'Email is required';
  }
  
  if (!validateEmail(email)) {
    return 'Please enter a valid email address';
  }
  
  if (existingCollaborators && existingCollaborators.some(collab => 
    collab.email.toLowerCase() === email.toLowerCase()
  )) {
    return 'User is already a collaborator';
  }
  
  return null;
};

// Share settings validation
export const validateShareSettings = (settings) => {
  const errors = {};
  
  if (settings.linkSharing && !settings.linkRole) {
    errors.linkRole = 'Link role is required when link sharing is enabled';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// General validation utilities
export const validateRequiredField = (value, fieldName) => {
  if (!validateRequired(value)) {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateMaxLength = (value, maxLength, fieldName) => {
  if (value && value.length > maxLength) {
    return `${fieldName} must be less than ${maxLength} characters`;
  }
  return null;
};

export const validateMinLength = (value, minLength, fieldName) => {
  if (value && value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }
  return null;
};

// Form validation helper
export const validateForm = (formData, validationRules) => {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    const value = formData[field];
    
    for (const rule of rules) {
      const error = rule(value);
      if (error) {
        errors[field] = error;
        break; // Stop at first error for this field
      }
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Async validation utilities
export const validateUniqueEmail = async (email, excludeUserId = null) => {
  // This would typically make an API call to check if email is already taken
  // For now, return true (valid)
  return true;
};

export const validateDocumentAccess = async (documentId, userId) => {
  // This would typically check if user has access to document
  // For now, return true (has access)
  return true;
};
