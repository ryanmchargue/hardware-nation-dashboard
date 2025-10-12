'use client';

import { useState } from 'react';
import { Modal } from './ui/Modal';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Lock, User, Shield } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onAdminLogin: (email: string) => boolean;
  onViewerLogin: (password: string) => boolean;
}

export function AuthModal({ isOpen, onAdminLogin, onViewerLogin }: AuthModalProps) {
  const [mode, setMode] = useState<'select' | 'admin' | 'viewer'>('select');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = onAdminLogin(email);
    if (!success) {
      setError('Invalid admin email. Only ryan.mchargue@fragile.co has edit access.');
    }
  };

  const handleViewerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = onViewerLogin(password);
    if (!success) {
      setError('Invalid password. Please try again.');
    }
  };

  const resetForm = () => {
    setMode('select');
    setEmail('');
    setPassword('');
    setError('');
  };

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="bg-[#121212] rounded-2xl border border-white/10 w-full max-w-md p-8 shadow-[0_0_40px_rgba(0,180,255,0.3)]">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Welcome to HN-Content Hub</h2>
        
        <div className="space-y-6">
        {mode === 'select' && (
          <>
            <p className="text-white/60 text-center mb-6">
              Choose how you&apos;d like to access the dashboard
            </p>
            
            <div className="space-y-4">
              <button
                onClick={() => setMode('admin')}
                className="w-full p-6 bg-gradient-to-br from-[#00B4FF]/10 to-transparent border border-[#00B4FF]/30 rounded-2xl hover:border-[#00B4FF] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#00B4FF]/10 rounded-xl">
                    <Shield className="text-[#00B4FF]" size={32} />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-xl font-semibold text-white mb-1">Admin Access</h3>
                    <p className="text-white/60 text-sm">Full editing permissions</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setMode('viewer')}
                className="w-full p-6 bg-gradient-to-br from-[#FF8C42]/10 to-transparent border border-[#FF8C42]/30 rounded-2xl hover:border-[#FF8C42] transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#FF8C42]/10 rounded-xl">
                    <User className="text-[#FF8C42]" size={32} />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-xl font-semibold text-white mb-1">Team Access</h3>
                    <p className="text-white/60 text-sm">View-only with password</p>
                  </div>
                </div>
              </button>
            </div>
          </>
        )}

        {mode === 'admin' && (
          <form onSubmit={handleAdminSubmit} className="space-y-6">
            <div className="text-center mb-4">
              <div className="inline-flex p-3 bg-[#00B4FF]/10 rounded-xl mb-3">
                <Shield className="text-[#00B4FF]" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white">Admin Login</h3>
              <p className="text-white/60 text-sm mt-1">Enter your Fragile email</p>
            </div>

            <Input
              type="email"
              label="Email"
              placeholder="ryan.mchargue@fragile.co"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                Login as Admin
              </Button>
              <Button type="button" variant="ghost" onClick={resetForm}>
                Back
              </Button>
            </div>
          </form>
        )}

        {mode === 'viewer' && (
          <form onSubmit={handleViewerSubmit} className="space-y-6">
            <div className="text-center mb-4">
              <div className="inline-flex p-3 bg-[#FF8C42]/10 rounded-xl mb-3">
                <Lock className="text-[#FF8C42]" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white">Team Access</h3>
              <p className="text-white/60 text-sm mt-1">Enter the team password</p>
            </div>

            <Input
              type="password"
              label="Password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
            />

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                Access Dashboard
              </Button>
              <Button type="button" variant="ghost" onClick={resetForm}>
                Back
              </Button>
            </div>
          </form>
        )}
        </div>
      </div>
    </div>
  );
}

