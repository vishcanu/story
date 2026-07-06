import { motion } from 'framer-motion';

interface ShootingStarProps {
  delay?: number;
  className?: string;
}

export function ShootingStar({ delay = 0, className = '' }: ShootingStarProps) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ x: '-10%', y: '10%', opacity: 0 }}
      animate={{
        x: ['0%', '80%'],
        y: ['10%', '60%'],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 8,
        ease: 'easeIn',
      }}
    >
      <div className="relative">
        <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_6px_2px_rgba(255,255,255,0.8)]" />
        <div
          className="absolute top-1/2 right-full h-px w-20 -translate-y-1/2"
          style={{
            background: 'linear-gradient(to left, rgba(255,255,255,0.8), transparent)',
          }}
        />
      </div>
    </motion.div>
  );
}
