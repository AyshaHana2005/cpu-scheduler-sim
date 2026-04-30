import React from 'react';
import { cn } from './GlassCard';

export function NeonButton({ children, onClick, className, variant = 'primary', disabled = false }) {
  const variants = {
    primary: 'bg-cyber-neonBlue/10 text-cyber-neonBlue border-cyber-neonBlue hover:bg-cyber-neonBlue/20 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]',
    secondary: 'bg-cyber-neonPurple/10 text-cyber-neonPurple border-cyber-neonPurple hover:bg-cyber-neonPurple/20 hover:shadow-[0_0_15px_rgba(176,38,255,0.4)]',
    danger: 'bg-cyber-neonPink/10 text-cyber-neonPink border-cyber-neonPink hover:bg-cyber-neonPink/20 hover:shadow-[0_0_15px_rgba(255,0,60,0.4)]',
    outline: 'bg-transparent text-white border-white/20 hover:border-white/50'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative px-6 py-2 border transition-all duration-300 uppercase tracking-widest text-sm font-bold',
        variants[variant],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {/* Small corner accents for that sci-fi look */}
      <span className="absolute top-0 left-0 w-1 h-1 bg-current opacity-50"></span>
      <span className="absolute bottom-0 right-0 w-1 h-1 bg-current opacity-50"></span>
      {children}
    </button>
  );
}
