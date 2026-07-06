import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Firefly {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  xOffset: number;
  yOffset: number;
}

interface FirefliesProps {
  count?: number;
  className?: string;
}

export function Fireflies({ count = 30, className = '' }: FirefliesProps) {
  const [fireflies, setFireflies] = useState<Firefly[]>([]);

  useEffect(() => {
    const generated: Firefly[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 4,
      xOffset: (Math.random() - 0.5) * 100,
      yOffset: (Math.random() - 0.5) * 60,
    }));
    setFireflies(generated);
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {fireflies.map((ff) => (
        <motion.div
          key={ff.id}
          className="absolute rounded-full"
          style={{
            left: `${ff.x}%`,
            top: `${ff.y}%`,
            width: ff.size,
            height: ff.size,
            background: 'radial-gradient(circle, rgba(253, 224, 71, 0.9) 0%, rgba(253, 224, 71, 0) 70%)',
            boxShadow: '0 0 6px 2px rgba(253, 224, 71, 0.4)',
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, ff.xOffset, -ff.xOffset / 2, 0],
            y: [0, ff.yOffset, -ff.yOffset / 2, 0],
          }}
          transition={{
            duration: ff.duration,
            repeat: Infinity,
            delay: ff.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
