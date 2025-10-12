'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', glow = false, onClick }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: "easeInOut" }}
      whileHover={{ 
        y: (onClick || glow) ? -2 : 0,
        transition: { duration: 0.18 }
      }}
      className={`
        bg-[#151517] rounded-md p-4 
        border border-[rgba(255,255,255,0.06)]
        shadow-[0_1px_6px_rgba(0,0,0,0.25)]
        hover:shadow-[0_4px_12px_rgba(0,0,0,0.35)]
        transition-all duration-[180ms] ease-in-out
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

