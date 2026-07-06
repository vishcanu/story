import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CursorParticle {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

export function CursorMagic() {
  const [particles, setParticles] = useState<CursorParticle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let frameId: number;
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      if (now - lastTime < 50) return;
      lastTime = now;

      setParticles((prev) => {
        const filtered = prev.filter((p) => now - p.createdAt < 1000);
        return [
          ...filtered.slice(-15),
          { id: now, x: e.clientX, y: e.clientY, createdAt: now },
        ];
      });
    };

    const animate = () => {
      setParticles((prev) => prev.filter((p) => Date.now() - p.createdAt < 1000));
      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      {/* Cursor glow */}
      <div
        className="fixed pointer-events-none z-[9999] w-6 h-6 rounded-full mix-blend-screen"
        style={{
          left: mousePos.x - 12,
          top: mousePos.y - 12,
          background: 'radial-gradient(circle, rgba(251, 113, 133, 0.4) 0%, transparent 70%)',
          transform: 'translate(0, 0)',
        }}
      />
      {/* Trail particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="fixed pointer-events-none z-[9998] rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            width: 4,
            height: 4,
            background: 'rgba(253, 224, 71, 0.6)',
          }}
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0, y: -20 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      ))}
    </>
  );
}
