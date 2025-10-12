'use client';

import { motion } from 'framer-motion';
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
}

export function Button({ 
  variant = 'primary', 
  children, 
  className = '',
  onClick,
  disabled,
  type,
  form,
  ...props 
}: ButtonProps) {
  const baseStyles = 'px-4 py-2 rounded-md font-medium transition-all duration-[180ms] ease-in-out disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-sm';
  
  const variants = {
    primary: 'bg-[#00B4FF] text-white hover:bg-[#0095d9]',
    secondary: 'bg-[#151517] text-white border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)] hover:bg-[#1a1a1c]',
    ghost: 'bg-transparent text-[#A0A0A0] hover:text-white hover:bg-[rgba(255,255,255,0.05)]',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      transition={{ duration: 0.18, ease: "easeInOut" }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
      form={form}
    >
      {children}
    </motion.button>
  );
}

