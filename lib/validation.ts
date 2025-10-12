// Input validation and sanitization utilities
import DOMPurify from 'dompurify';

interface ValidationResult {
  isValid: boolean;
  sanitizedValue: string;
  errors: string[];
}

// XSS Protection
export function sanitizeInput(input: string): string {
  // Remove HTML tags and potentially dangerous content
  const clean = DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
    KEEP_CONTENT: true,
  });
  
  // Additional sanitization
  return clean
    .replace(/[<>]/g, '') // Remove remaining < >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
}

// SQL Injection Protection (for future database integration)
export function sanitizeForSQL(input: string): string {
  return input
    .replace(/['"`;]/g, '') // Remove quotes and semicolons
    .replace(/--/g, '') // Remove SQL comments
    .replace(/\/\*/g, '') // Remove block comment start
    .replace(/\*\//g, '') // Remove block comment end
    .trim();
}

// Validate email format
export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  const sanitized = sanitizeInput(email);
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!sanitized) {
    errors.push('Email is required');
  } else if (!emailRegex.test(sanitized)) {
    errors.push('Invalid email format');
  } else if (sanitized.length > 254) {
    errors.push('Email is too long');
  }
  
  return {
    isValid: errors.length === 0,
    sanitizedValue: sanitized,
    errors,
  };
}

// Validate password strength
export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];
  
  if (!password) {
    errors.push('Password is required');
  } else {
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain number');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain special character');
    }
  }
  
  return {
    isValid: errors.length === 0,
    sanitizedValue: password,
    errors,
  };
}

// Validate content input (for journal entries, etc.)
export function validateContent(content: string, maxLength: number = 10000): ValidationResult {
  const errors: string[] = [];
  const sanitized = sanitizeInput(content);
  
  if (!sanitized.trim()) {
    errors.push('Content cannot be empty');
  } else if (sanitized.length > maxLength) {
    errors.push(`Content exceeds maximum length of ${maxLength} characters`);
  }
  
  // Check for suspicious patterns
  const suspiciousPatterns = [
    /<script/gi,
    /javascript:/gi,
    /vbscript:/gi,
    /onload=/gi,
    /onerror=/gi,
  ];
  
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(content)) {
      errors.push('Content contains potentially dangerous code');
      break;
    }
  }
  
  return {
    isValid: errors.length === 0,
    sanitizedValue: sanitized,
    errors,
  };
}

// Validate file uploads
export function validateFileUpload(file: File): ValidationResult {
  const errors: string[] = [];
  
  // Check file size (max 10MB)
  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    errors.push('File size exceeds 10MB limit');
  }
  
  // Check file type
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'text/plain',
    'application/json',
  ];
  
  if (!allowedTypes.includes(file.type)) {
    errors.push('File type not allowed');
  }
  
  // Check file name
  const sanitizedName = sanitizeInput(file.name);
  if (sanitizedName !== file.name) {
    errors.push('File name contains invalid characters');
  }
  
  return {
    isValid: errors.length === 0,
    sanitizedValue: sanitizedName,
    errors,
  };
}

// Rate limiting for form submissions
export function validateSubmissionRate(action: string): ValidationResult {
  const errors: string[] = [];
  const key = `submission_${action}`;
  const now = Date.now();
  const lastSubmission = localStorage.getItem(key);
  
  if (lastSubmission) {
    const timeDiff = now - parseInt(lastSubmission);
    const minInterval = 2000; // 2 seconds between submissions
    
    if (timeDiff < minInterval) {
      errors.push('Please wait before submitting again');
    }
  }
  
  return {
    isValid: errors.length === 0,
    sanitizedValue: '',
    errors,
  };
}
