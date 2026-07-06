import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface MagicButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function MagicButton({ children, onClick, className = '', variant = 'primary' }: MagicButtonProps) {
  const baseStyles = 'relative px-8 py-4 rounded-full font-body font-semibold text-lg cursor-pointer overflow-hidden';
  
  const variants = {
    primary: 'bg-gradient-to-r from-fairy-400 via-dream-400 to-fairy-500 text-white shadow-lg shadow-fairy-500/30',
    secondary: 'glass border border-fairy-300/30 text-fairy-200',
    ghost: 'bg-transparent text-fairy-300 hover:text-fairy-200',
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
