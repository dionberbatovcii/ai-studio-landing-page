import React from 'react';
import { ArrowRight } from 'lucide-react';

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: boolean;
}

export const GlowButton: React.FC<GlowButtonProps> = ({ 
  children, 
  variant = 'primary', 
  icon = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 font-display font-medium tracking-wide transition-all duration-300 group";
  
  const variants = {
    primary: "bg-white text-black hover:bg-gray-100 hover:scale-105",
    secondary: "bg-zorux-purple/10 text-zorux-purple border border-zorux-purple/20 hover:bg-zorux-purple/20 hover:border-zorux-purple/50",
    outline: "bg-transparent text-white border border-white/20 hover:border-white/50 hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/50 blur-lg opacity-0 group-hover:opacity-50 transition-opacity" />
      )}
    </button>
  );
};