'use client';

import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs text-[#A0A0A0] font-medium">
          {label}
        </label>
      )}
      <input
        className={`
          bg-[#151517] border border-[rgba(255,255,255,0.06)] rounded-md px-3 py-2
          text-white placeholder:text-[#6C6C6C] text-sm
          focus:outline-none focus:border-[#00B4FF] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]
          transition-all duration-[180ms] ease-in-out
          ${className}
        `}
        {...props}
      />
    </div>
  );
}

interface TextareaProps extends InputHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  rows?: number;
}

export function Textarea({ label, className = '', rows = 4, ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs text-[#A0A0A0] font-medium">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={`
          bg-[#151517] border border-[rgba(255,255,255,0.06)] rounded-md px-3 py-2
          text-white placeholder:text-[#6C6C6C] text-sm
          focus:outline-none focus:border-[#00B4FF] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]
          transition-all duration-[180ms] ease-in-out
          resize-none
          ${className}
        `}
        {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
      />
    </div>
  );
}

