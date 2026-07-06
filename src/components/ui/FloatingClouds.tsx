import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Cloud {
  id: number;
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface FloatingCloudsProps {
  count?: number;
  className?: string;
}

export function FloatingClouds({ count = 6, className = '' }: FloatingCloudsProps) {
  const [clouds, setClouds] = useState<Cloud[]>([]);

  useEffect(() => {
    const generated: Cloud[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100 - 10,
      y: Math.random() * 30 + 5,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 40 + 30,
      delay: Math.random() * 20,
      opacity: Math.random() * 0.15 + 0.05,
    }));
    setClouds(generated);
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute"
          style={{
            top: `${cloud.y}%`,
            transform: `scale(${cloud.scale})`,
            opacity: cloud.opacity,
          }}
          animate={{
            x: ['-100px', `${window.innerWidth + 200}px`],
          }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            delay: cloud.delay,
            ease: 'linear',
          }}
        >
          <svg width="200" height="80" viewBox="0 0 200 80" fill="white">
            <ellipse cx="70" cy="50" rx="40" ry="20" />
            <ellipse cx="110" cy="45" rx="35" ry="25" />
            <ellipse cx="140" cy="52" rx="30" ry="18" />
            <ellipse cx="90" cy="55" rx="45" ry="18" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
