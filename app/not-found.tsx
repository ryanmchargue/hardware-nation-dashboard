import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex p-4 bg-[var(--color-accent-primary)]/10 rounded-full mb-6">
          <AlertCircle className="text-[var(--color-accent-primary)]" size={64} />
        </div>
        <h1 className="text-6xl font-bold text-[var(--color-text-primary)] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-4">
          Page Not Found
        </h2>
        <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link 
          href="/"
          className="inline-block px-6 py-3 bg-[var(--color-accent-primary)] text-[var(--color-text-primary)] rounded-md font-medium hover:bg-[#0095d9] transition-all duration-[180ms] ease-in-out"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

