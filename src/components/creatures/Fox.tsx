import { motion } from 'framer-motion';

interface FoxProps {
  className?: string;
  size?: number;
}

export function Fox({ className = '', size = 100 }: FoxProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [-2, 2, -2] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Body */}
        <ellipse cx="50" cy="68" rx="22" ry="18" fill="#fb923c" />
        {/* Chest */}
        <ellipse cx="50" cy="72" rx="12" ry="12" fill="#fef3c7" />
        {/* Head */}
        <circle cx="50" cy="42" r="18" fill="#fb923c" />
        {/* Left ear */}
        <polygon points="35,28 30,10 42,25" fill="#fb923c" />
        <polygon points="36,26 33,15 41,24" fill="#fde68a" />
        {/* Right ear */}
        <polygon points="65,28 70,10 58,25" fill="#fb923c" />
        <polygon points="64,26 67,15 59,24" fill="#fde68a" />
        {/* Face marking */}
        <path d="M40 38 Q50 52 60 38" fill="#fef3c7" />
        {/* Eyes */}
        <circle cx="43" cy="40" r="3" fill="#4a4a4a" />
        <circle cx="57" cy="40" r="3" fill="#4a4a4a" />
        <circle cx="44" cy="39" r="1" fill="white" />
        <circle cx="58" cy="39" r="1" fill="white" />
        {/* Nose */}
        <circle cx="50" cy="46" r="2.5" fill="#4a4a4a" />
        {/* Mouth */}
        <path d="M47 49 Q50 51 53 49" stroke="#4a4a4a" strokeWidth="1" fill="none" strokeLinecap="round" />
        {/* Tail */}
        <motion.path
          d="M72 68 Q88 55 82 42 Q78 35 75 40 Q72 48 68 58"
          fill="#fb923c"
          animate={{ d: [
            "M72 68 Q88 55 82 42 Q78 35 75 40 Q72 48 68 58",
            "M72 68 Q90 58 84 44 Q80 37 77 42 Q74 50 70 60",
            "M72 68 Q88 55 82 42 Q78 35 75 40 Q72 48 68 58",
          ]}}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <ellipse cx="81" cy="41" rx="4" ry="4" fill="#fef3c7" />
        {/* Feet */}
        <ellipse cx="40" cy="84" rx="6" ry="4" fill="#4a4a4a" />
        <ellipse cx="60" cy="84" rx="6" ry="4" fill="#4a4a4a" />
      </svg>
    </motion.div>
  );
}
