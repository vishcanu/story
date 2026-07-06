import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Petal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
}

interface CherryBlossomsProps {
  count?: number;
  className?: string;
}

export function CherryBlossoms({ count = 15, className = '' }: CherryBlossomsProps) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: Math.random() * 8 + 8,
      size: Math.random() * 12 + 8,
      rotation: Math.random() * 360,
    }));
    setPetals(generated);
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: '-5%',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(petal.id) * 50, Math.cos(petal.id) * -30, 0],
            rotate: [petal.rotation, petal.rotation + 720],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        >
          <svg width={petal.size} height={petal.size} viewBox="0 0 24 24">
            <ellipse cx="12" cy="12" rx="5" ry="8" fill="rgba(255, 183, 197, 0.7)" transform="rotate(30 12 12)" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
