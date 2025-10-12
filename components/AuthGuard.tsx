'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AuthModal } from './AuthModal';

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { isLoaded, isAuthenticated, loginAdmin, loginViewer } = useAuth();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0B0B]">
        <div className="text-white/50">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AuthModal
        isOpen={true}
        onAdminLogin={loginAdmin}
        onViewerLogin={loginViewer}
      />
    );
  }

  return <>{children}</>;
}

