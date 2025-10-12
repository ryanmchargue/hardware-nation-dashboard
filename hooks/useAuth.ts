'use client';

import { useState, useEffect } from 'react';
import { User, getStoredAuth, setStoredAuth, clearAuth, authenticateAdmin, authenticateViewer } from '@/lib/auth';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedUser = getStoredAuth();
    setUser(storedUser);
    setIsLoaded(true);
  }, []);

  const loginAdmin = (email: string): boolean => {
    if (authenticateAdmin(email)) {
      const newUser: User = {
        email,
        role: 'admin',
        authenticated: true,
      };
      setUser(newUser);
      setStoredAuth(newUser);
      return true;
    }
    return false;
  };

  const loginViewer = (password: string): boolean => {
    if (authenticateViewer(password)) {
      const newUser: User = {
        role: 'viewer',
        authenticated: true,
      };
      setUser(newUser);
      setStoredAuth(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    clearAuth();
  };

  return {
    user,
    isLoaded,
    isAuthenticated: user?.authenticated || false,
    isAdmin: user?.role === 'admin',
    canEdit: user?.role === 'admin',
    canView: user?.authenticated || false,
    loginAdmin,
    loginViewer,
    logout,
  };
}

