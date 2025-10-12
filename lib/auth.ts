// Simple authentication for Phase 1
// Phase 2 will use NextAuth.js with proper backend

export const ADMIN_EMAIL = 'ryan.mchargue@fragile.co';
export const VIEWER_PASSWORD = 'Fragilestrong';

export interface User {
  email?: string;
  role: 'admin' | 'viewer';
  authenticated: boolean;
}

export function getStoredAuth(): User | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem('hn_auth');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function setStoredAuth(user: User): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('hn_auth', JSON.stringify(user));
}

export function clearAuth(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('hn_auth');
}

export function authenticateAdmin(email: string): boolean {
  return email === ADMIN_EMAIL;
}

export function authenticateViewer(password: string): boolean {
  return password === VIEWER_PASSWORD;
}

export function isAdmin(user: User | null): boolean {
  return user?.role === 'admin' && user?.authenticated;
}

export function canEdit(user: User | null): boolean {
  return isAdmin(user);
}

export function canView(user: User | null): boolean {
  return user?.authenticated === true;
}

