import { useState, useEffect } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  angle: number;
  color: string;
}

export function useParticles(count: number = 50) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = [
      'rgba(251, 113, 133, 0.6)',
      'rgba(217, 70, 239, 0.5)',
      'rgba(139, 92, 246, 0.5)',
      'rgba(253, 224, 71, 0.6)',
      'rgba(255, 255, 255, 0.4)',
    ];

    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      opacity: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 2 + 0.5,
      angle: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)]!,
    }));

    setParticles(newParticles);
  }, [count]);

  return particles;
}
