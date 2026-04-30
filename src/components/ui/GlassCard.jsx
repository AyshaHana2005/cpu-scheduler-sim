import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function GlassCard({ children, className, variant = 'default' }) {
  const variants = {
    default: 'glass-panel',
    blue: 'glass-panel-neon-blue',
    purple: 'glass-panel-neon-purple',
    danger: 'glass-panel border-cyber-neonPink/40 shadow-[0_0_15px_rgba(255,0,60,0.1)]'
  };

  return (
    <div className={cn(variants[variant], 'p-6', className)}>
      {children}
    </div>
  );
}
