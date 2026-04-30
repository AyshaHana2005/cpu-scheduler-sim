import React from 'react';
import { cn } from './GlassCard';

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-cyber-gray text-white border border-white/10',
    success: 'bg-cyber-neonGreen/10 text-cyber-neonGreen border border-cyber-neonGreen/30',
    warning: 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/30',
    danger: 'bg-cyber-neonPink/10 text-cyber-neonPink border border-cyber-neonPink/30',
    info: 'bg-cyber-neonBlue/10 text-cyber-neonBlue border border-cyber-neonBlue/30'
  };

  return (
    <span className={cn('px-2 py-1 rounded text-xs font-mono uppercase tracking-wider', variants[variant], className)}>
      {children}
    </span>
  );
}
