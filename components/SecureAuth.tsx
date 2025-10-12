'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Eye, EyeOff, Shield, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { verifyPassword, createSession, validateSession, clearSession } from '@/lib/security';

interface SecureAuthProps {
  children: React.ReactNode;
}

export function SecureAuth({ children }: SecureAuthProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = () => {
      if (validateSession()) {
        setIsAuthenticated(true);
      } else {
        clearSession();
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLocked) {
      setError('Too many failed attempts. Please wait before trying again.');
      return;
    }

    if (!password.trim()) {
      setError('Please enter the password');
      return;
    }

    // Simulate network delay for security
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (verifyPassword(password)) {
      createSession();
      setIsAuthenticated(true);
      setError('');
      setAttempts(0);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        setIsLocked(true);
        setError('Too many failed attempts. Access locked for 5 minutes.');
        setTimeout(() => {
          setIsLocked(false);
          setAttempts(0);
          setError('');
        }, 5 * 60 * 1000); // 5 minutes
      } else {
        setError(`Invalid password. ${3 - newAttempts} attempts remaining.`);
      }
      
      setPassword('');
    }
  };

  const handleLogout = () => {
    clearSession();
    setIsAuthenticated(false);
    setPassword('');
    setError('');
    setAttempts(0);
    setIsLocked(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-accent-primary)] mx-auto mb-4"></div>
          <p className="text-[var(--color-text-secondary)]">Loading secure dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex p-4 bg-[var(--color-accent-primary)]/10 rounded-full mb-4">
              <Shield className="text-[var(--color-accent-primary)]" size={48} />
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
              Hardware Nation
            </h1>
            <p className="text-[var(--color-text-secondary)]">
              Content Command Center - Secure Access
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <Input
                label="Access Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter secure password"
                required
                disabled={isLocked}
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                disabled={isLocked}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-400 text-sm"
              >
                <AlertTriangle size={16} />
                {error}
              </motion.div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isLocked || !password.trim()}
            >
              <Lock size={20} className="mr-2" />
              {isLocked ? 'Access Locked' : 'Access Dashboard'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-[var(--color-border)] text-center">
            <p className="text-xs text-[var(--color-text-muted)]">
              🔒 Secure access required for Hardware Nation operations
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* Security Header */}
      <div className="bg-[var(--color-surface)] border-b border-[var(--color-border)] px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="text-green-400" size={20} />
            <span className="text-sm text-[var(--color-text-secondary)]">
              🔒 Secure Session Active
            </span>
          </div>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="text-xs px-3 py-1.5 text-[var(--color-text-secondary)] hover:text-red-400"
          >
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative">
        {children}
      </div>
    </div>
  );
}
