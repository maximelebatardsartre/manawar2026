import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Radar: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-64 h-64 rounded-full border-2 border-radar/30 bg-army-dark/50 backdrop-blur-sm overflow-hidden ${className}`}>
      {/* Grid lines */}
      <div className="absolute inset-0 border border-radar/20 rounded-full scale-75"></div>
      <div className="absolute inset-0 border border-radar/20 rounded-full scale-50"></div>
      <div className="absolute inset-0 border border-radar/20 rounded-full scale-25"></div>
      <div className="absolute inset-0 w-full h-[1px] bg-radar/30 top-1/2 -translate-y-1/2"></div>
      <div className="absolute inset-0 h-full w-[1px] bg-radar/30 left-1/2 -translate-x-1/2"></div>
      
      {/* Sweep */}
      <div className="absolute inset-0 rounded-full radar-sweep origin-center bg-gradient-to-tr from-transparent via-transparent to-radar/40"></div>
      
      {/* Blips */}
      <motion.div 
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-alert rounded-full shadow-[0_0_5px_#b60000]"
      />
      <motion.div 
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.2 }}
        className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-radar rounded-full shadow-[0_0_5px_#00ff91]"
      />
    </div>
  );
};

export const Typewriter: React.FC<{ text: string; speed?: number; className?: string; delay?: number }> = ({ 
  text, 
  speed = 30, 
  className = '',
  delay = 0 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayedText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [displayedText, text, speed, started]);

  return <span className={`font-typewriter ${className} ${displayedText.length < text.length ? 'typewriter' : ''}`}>{displayedText}</span>;
};

export const GlitchText: React.FC<{ text: string; as?: 'h1' | 'h2' | 'h3' | 'span' | 'p'; className?: string }> = ({ 
  text, 
  as = 'span', 
  className = '' 
}) => {
  const Component = as as any;
  return (
    <Component className={`glitch-text uppercase tracking-widest ${className}`} data-text={text}>
      {text}
    </Component>
  );
};

export const SectionTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
      transition={{ duration: 0.5 }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};