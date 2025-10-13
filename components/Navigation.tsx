'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, BookOpen, LayoutDashboard, BarChart3, Library, Lightbulb, Package, MapPin, FileText } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Daily Journal', href: '/journal', icon: BookOpen },
  { name: 'Content Pipeline', href: '/tracker', icon: LayoutDashboard },
  { name: 'Content Scripts', href: '/scripts', icon: FileText },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Reference Library', href: '/library', icon: Library },
  { name: 'Ideation Board', href: '/ideas', icon: Lightbulb },
  { name: 'Equipment', href: '/equipment', icon: Package },
  { name: 'Space Planning', href: '/space', icon: MapPin },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 h-screen w-64 bg-[var(--color-bg)] border-r border-[var(--color-border)] px-6 py-8 flex flex-col z-40 transition-colors duration-300">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[var(--color-text-primary)] mb-0.5">Hardware Nation</h2>
          <p className="text-xs text-[var(--color-text-muted)] font-normal">Content Command Center</p>
        </div>
        <ThemeToggle />
      </div>

      <div className="flex-1 space-y-0.5">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                whileHover={{ x: 1 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
                className={`
                  flex items-center gap-2.5 px-3 py-2 rounded-md transition-all duration-[180ms] ease-in-out
                  ${isActive 
                    ? 'bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)]' 
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-border)]'
                  }
                `}
              >
                <Icon size={16} strokeWidth={2} />
                <span className="font-medium text-sm">{item.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto pt-6 border-t border-[var(--color-border)]">
        <div className="text-xs text-[var(--color-text-muted)]">
          <p>Built by Ryan McHargue</p>
          <p className="mt-1">Trial Period at Fragile</p>
        </div>
      </div>
    </nav>
  );
}

