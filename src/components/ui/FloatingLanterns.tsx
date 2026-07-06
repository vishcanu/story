import { motion } from 'framer-motion';

interface Lantern {
  id: number;
  x: number;
  delay: number;
  size: number;
}

interface FloatingLanternsProps {
  count?: number;
  className?: string;
}

export function FloatingLanterns({ count = 8, className = '' }: FloatingLanternsProps) {
  const lanterns: Lantern[] = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 10 + (i / count) * 80,
    delay: Math.random() * 6,
    size: Math.random() * 15 + 20,
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {lanterns.map((lantern) => (
        <motion.div
          key={lantern.id}
          className="absolute"
          style={{
            left: `${lantern.x}%`,
            bottom: '-5%',
          }}
          animate={{
            y: [0, -(window.innerHeight + 100)],
            x: [0, Math.sin(lantern.id) * 30],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: 12 + lantern.delay,
            repeat: Infinity,
            delay: lantern.delay,
            ease: 'linear',
          }}
        >
          <div
            className="rounded-[40%]"
            style={{
              width: lantern.size,
              height: lantern.size * 1.4,
              background: 'radial-gradient(ellipse, rgba(251, 191, 36, 0.8), rgba(249, 115, 22, 0.5), transparent)',
              boxShadow: '0 0 10px rgba(251, 191, 36, 0.3)',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
