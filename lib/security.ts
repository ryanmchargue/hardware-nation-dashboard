// Security utilities for Hardware Nation Dashboard
import CryptoJS from 'crypto-js';

// Security configuration
const SECURITY_CONFIG = {
  // Password for site access
  SITE_PASSWORD: 'Twinkiecowboy99!',
  
  // Encryption key (in production, this should be environment variable)
  ENCRYPTION_KEY: 'hardware-nation-secure-key-2024-v2',
  
  // Session timeout (30 minutes)
  SESSION_TIMEOUT: 30 * 60 * 1000,
  
  // Storage keys
  ENCRYPTED_PREFIX: 'hn_encrypted_',
  SESSION_KEY: 'hn_session',
  AUTH_KEY: 'hn_auth'
};

// Password hashing (using bcrypt-like approach with crypto-js)
export function hashPassword(password: string): string {
  return CryptoJS.PBKDF2(password, SECURITY_CONFIG.ENCRYPTION_KEY, {
    keySize: 256 / 32,
    iterations: 10000
  }).toString();
}

// Verify password
export function verifyPassword(password: string): boolean {
  const hashedInput = hashPassword(password);
  const storedHash = hashPassword(SECURITY_CONFIG.SITE_PASSWORD);
  return hashedInput === storedHash;
}

// Encrypt data before storing in localStorage
export function encryptData(data: unknown): string {
  const jsonString = JSON.stringify(data);
  const encrypted = CryptoJS.AES.encrypt(jsonString, SECURITY_CONFIG.ENCRYPTION_KEY).toString();
  return encrypted;
}

// Decrypt data from localStorage
export function decryptData(encryptedData: string): unknown {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, SECURITY_CONFIG.ENCRYPTION_KEY);
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedString);
  } catch (error) {
    console.error('Decryption failed:', error);
    return null;
  }
}

// Session management
export function createSession(): string {
  const sessionId = CryptoJS.lib.WordArray.random(32).toString();
  const sessionData = {
    id: sessionId,
    createdAt: Date.now(),
    expiresAt: Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT
  };
  
  localStorage.setItem(SECURITY_CONFIG.SESSION_KEY, encryptData(sessionData));
  return sessionId;
}

export function validateSession(): boolean {
  try {
    const encryptedSession = localStorage.getItem(SECURITY_CONFIG.SESSION_KEY);
    if (!encryptedSession) return false;
    
    const sessionData = decryptData(encryptedSession) as { expiresAt: number };
    if (!sessionData) return false;
    
    const now = Date.now();
    if (now > sessionData.expiresAt) {
      localStorage.removeItem(SECURITY_CONFIG.SESSION_KEY);
      return false;
    }
    
    // Extend session if valid
    sessionData.expiresAt = now + SECURITY_CONFIG.SESSION_TIMEOUT;
    localStorage.setItem(SECURITY_CONFIG.SESSION_KEY, encryptData(sessionData));
    return true;
  } catch (error) {
    console.error('Session validation failed:', error);
    return false;
  }
}

export function clearSession(): void {
  localStorage.removeItem(SECURITY_CONFIG.SESSION_KEY);
  localStorage.removeItem(SECURITY_CONFIG.AUTH_KEY);
}

// Secure storage wrapper
export function secureSetItem(key: string, value: unknown): void {
  const encryptedKey = SECURITY_CONFIG.ENCRYPTED_PREFIX + key;
  const encryptedValue = encryptData(value);
  localStorage.setItem(encryptedKey, encryptedValue);
}

export function secureGetItem(key: string): unknown {
  const encryptedKey = SECURITY_CONFIG.ENCRYPTED_PREFIX + key;
  const encryptedValue = localStorage.getItem(encryptedKey);
  if (!encryptedValue) return null;
  return decryptData(encryptedValue);
}

export function secureRemoveItem(key: string): void {
  const encryptedKey = SECURITY_CONFIG.ENCRYPTED_PREFIX + key;
  localStorage.removeItem(encryptedKey);
}

// Security headers and CSRF protection
export function generateCSRFToken(): string {
  return CryptoJS.lib.WordArray.random(16).toString();
}

export function validateCSRFToken(token: string, storedToken: string): boolean {
  return token === storedToken;
}
