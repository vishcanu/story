import { motion } from 'framer-motion';

interface BunnyProps {
  className?: string;
  sleeping?: boolean;
  size?: number;
}

export function Bunny({ className = '', sleeping = false, size = 120 }: BunnyProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={sleeping ? {} : { y: [-3, 3, -3] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Body */}
        <ellipse cx="60" cy="75" rx="28" ry="25" fill="#fde8e8" />
        {/* Head */}
        <circle cx="60" cy="50" r="22" fill="#fef2f2" />
        {/* Left ear */}
        <ellipse cx="47" cy="22" rx="7" ry="20" fill="#fef2f2" />
        <ellipse cx="47" cy="22" rx="4" ry="15" fill="#fecdd3" />
        {/* Right ear */}
        <ellipse cx="73" cy="22" rx="7" ry="20" fill="#fef2f2" />
        <ellipse cx="73" cy="22" rx="4" ry="15" fill="#fecdd3" />
        {/* Eyes */}
        {sleeping ? (
          <>
            <path d="M50 48 Q53 51 56 48" stroke="#4a4a4a" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M64 48 Q67 51 70 48" stroke="#4a4a4a" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="52" cy="48" r="3.5" fill="#4a4a4a" />
            <circle cx="68" cy="48" r="3.5" fill="#4a4a4a" />
            <circle cx="53" cy="47" r="1.2" fill="white" />
            <circle cx="69" cy="47" r="1.2" fill="white" />
          </>
        )}
        {/* Nose */}
        <ellipse cx="60" cy="54" rx="2.5" ry="2" fill="#fda4af" />
        {/* Mouth */}
        <path d="M57 57 Q60 60 63 57" stroke="#e5a0a0" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Cheeks */}
        <circle cx="46" cy="53" r="4" fill="rgba(253, 164, 175, 0.3)" />
        <circle cx="74" cy="53" r="4" fill="rgba(253, 164, 175, 0.3)" />
        {/* Tail */}
        <circle cx="85" cy="80" r="6" fill="#fef2f2" />
        {/* Feet */}
        <ellipse cx="48" cy="97" rx="10" ry="5" fill="#fef2f2" />
        <ellipse cx="72" cy="97" rx="10" ry="5" fill="#fef2f2" />
        {/* Sleeping Zzz */}
        {sleeping && (
          <motion.g
            animate={{ opacity: [0, 1, 0], y: [-5, -15] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <text x="82" y="35" fill="#a0aec0" fontSize="10" fontWeight="bold">z</text>
            <text x="88" y="28" fill="#a0aec0" fontSize="8" fontWeight="bold">z</text>
            <text x="93" y="22" fill="#a0aec0" fontSize="6" fontWeight="bold">z</text>
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}
