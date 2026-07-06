import { motion } from 'framer-motion';

interface BearProps {
  className?: string;
  size?: number;
}

export function Bear({ className = '', size = 90 }: BearProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [-2, 2, -2], rotate: [-1, 1, -1] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Body */}
        <ellipse cx="45" cy="60" rx="22" ry="20" fill="#a78bfa" />
        {/* Belly */}
        <ellipse cx="45" cy="63" rx="13" ry="12" fill="#e9d5ff" />
        {/* Head */}
        <circle cx="45" cy="35" r="18" fill="#a78bfa" />
        {/* Left ear */}
        <circle cx="30" cy="20" r="8" fill="#a78bfa" />
        <circle cx="30" cy="20" r="5" fill="#e9d5ff" />
        {/* Right ear */}
        <circle cx="60" cy="20" r="8" fill="#a78bfa" />
        <circle cx="60" cy="20" r="5" fill="#e9d5ff" />
        {/* Eyes */}
        <circle cx="38" cy="33" r="3.5" fill="#4a4a4a" />
        <circle cx="52" cy="33" r="3.5" fill="#4a4a4a" />
        <circle cx="39" cy="32" r="1.2" fill="white" />
        <circle cx="53" cy="32" r="1.2" fill="white" />
        {/* Nose */}
        <ellipse cx="45" cy="39" rx="3" ry="2.5" fill="#7c3aed" />
        {/* Mouth */}
        <path d="M42 42 Q45 44 48 42" stroke="#7c3aed" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Cheeks */}
        <circle cx="33" cy="38" r="3.5" fill="rgba(167, 139, 250, 0.4)" />
        <circle cx="57" cy="38" r="3.5" fill="rgba(167, 139, 250, 0.4)" />
        {/* Feet */}
        <ellipse cx="35" cy="78" rx="8" ry="5" fill="#a78bfa" />
        <ellipse cx="55" cy="78" rx="8" ry="5" fill="#a78bfa" />
        <ellipse cx="35" cy="78" rx="5" ry="3" fill="#e9d5ff" />
        <ellipse cx="55" cy="78" rx="5" ry="3" fill="#e9d5ff" />
      </svg>
    </motion.div>
  );
}
