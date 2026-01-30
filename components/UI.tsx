import React from 'react';
import { GlitchText } from './Effects';

export const Button: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'alert'; 
  className?: string;
  disabled?: boolean;
}> = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  
  const baseStyles = "relative px-6 py-3 font-stencil uppercase tracking-widest text-lg transition-all border-2 clip-path-polygon group overflow-hidden";
  
  const variants = {
    primary: "border-beige text-beige hover:bg-beige hover:text-army-dark",
    secondary: "border-steel text-steel hover:border-beige hover:text-beige",
    alert: "border-alert text-alert hover:bg-alert hover:text-white"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      <span className="relative z-10 glitch-text">{children}</span>
      {/* Hover Background Slide Effect */}
      <div className="absolute inset-0 bg-current transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 origin-left -z-0 opacity-20"></div>
    </button>
  );
};

export const MilitaryCard: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({ children, className = '', title }) => {
  return (
    <div className={`relative bg-army-light/80 border border-steel/50 p-6 backdrop-blur-sm ${className}`}>
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-beige"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-beige"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-beige"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-beige"></div>
      
      {title && (
        <div className="absolute -top-3 left-6 bg-army-dark px-2 border border-steel text-xs font-mono text-beige uppercase tracking-wider">
          {title}
        </div>
      )}
      
      {children}
    </div>
  );
};

export const Stamp: React.FC<{ text: string; variant: 'approved' | 'pending' | 'rejected' }> = ({ text, variant }) => {
  const colors = {
    approved: "text-radar border-radar",
    pending: "text-beige border-beige",
    rejected: "text-alert border-alert"
  };

  return (
    <div className={`absolute top-4 right-4 rotate-[-15deg] border-4 border-double px-4 py-1 font-stencil text-xl uppercase opacity-80 tracking-widest mask-grunge ${colors[variant]}`}>
      {text}
    </div>
  );
};