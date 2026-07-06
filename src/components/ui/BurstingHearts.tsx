import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Heart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  emoji: string;
}

const MARATHI_SURPRISES = [
  { text: 'मी तुझ्यावर खूप प्रेम करतो ❤️', translation: 'I love you so much' },
  { text: 'तू माझं जग आहेस 🌍', translation: 'You are my world' },
  { text: 'माझं हृदय फक्त तुझ्यासाठी धडकतं 💓', translation: 'My heart beats only for you' },
  { text: 'तुझ्याशिवाय काहीच नाही ✨', translation: 'Nothing without you' },
  { text: 'तू माझ्या आयुष्यातलं सर्वात सुंदर स्वप्न 🌸', translation: 'You are the most beautiful dream of my life' },
  { text: 'मला तुझी खूप आठवण येते 🥺', translation: 'I miss you so much' },
  { text: 'तू माझी जान आहेस 💕', translation: 'You are my life' },
  { text: 'तुझं हसू म्हणजे माझं सगळं 😊', translation: 'Your smile is my everything' },
];

const BURST_EMOJIS = ['💖', '💗', '💕', '✨', '🌸', '💫', '⭐', '🦋'];

export function BurstingHearts() {
  const [hearts] = useState<Heart[]>(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: 8 + Math.random() * 84,
      y: 15 + Math.random() * 70,
      size: 24 + Math.random() * 12,
      delay: Math.random() * 4,
    }))
  );

  const [bursting, setBursting] = useState<number | null>(null);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [surprise, setSurprise] = useState<{ text: string; translation: string } | null>(null);
  const [usedSurprises, setUsedSurprises] = useState<number[]>([]);
  const [burstedHearts, setBurstedHearts] = useState<Set<number>>(new Set());

  const handleHeartClick = useCallback((heartId: number) => {
    if (burstedHearts.has(heartId) || bursting !== null) return;

    setBursting(heartId);

    // Create burst particles
    const heart = hearts.find((h) => h.id === heartId)!;
    const newParticles: BurstParticle[] = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: heart.x,
      y: heart.y,
      angle: (i / 12) * 360,
      distance: 40 + Math.random() * 60,
      emoji: BURST_EMOJIS[Math.floor(Math.random() * BURST_EMOJIS.length)]!,
    }));
    setParticles(newParticles);

    // Pick a surprise
    const available = MARATHI_SURPRISES.filter((_, i) => !usedSurprises.includes(i));
    const pool = available.length > 0 ? available : MARATHI_SURPRISES;
    const idx = MARATHI_SURPRISES.indexOf(pool[Math.floor(Math.random() * pool.length)]!);
    setUsedSurprises((prev) => [...prev, idx]);
    setSurprise(MARATHI_SURPRISES[idx]!);

    // Mark as bursted
    setBurstedHearts((prev) => new Set([...prev, heartId]));

    // Cleanup
    setTimeout(() => {
      setParticles([]);
      setBursting(null);
    }, 2000);

    setTimeout(() => {
      setSurprise(null);
    }, 4000);
  }, [burstedHearts, bursting, hearts, usedSurprises]);

  return (
    <>
      {/* Floating Hearts */}
      {hearts.map((heart) =>
        !burstedHearts.has(heart.id) ? (
          <motion.button
            key={heart.id}
            className="fixed z-40 cursor-pointer select-none"
            style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.5, 0.8, 0.5],
              scale: [0.9, 1.1, 0.9],
              y: [-5, 5, -5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: heart.delay,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.4, opacity: 1 }}
            onClick={() => handleHeartClick(heart.id)}
          >
            <motion.span
              style={{ fontSize: heart.size }}
              animate={
                bursting === heart.id
                  ? { scale: [1, 2.5, 3], opacity: [1, 1, 0] }
                  : {}
              }
              transition={{ duration: 0.5 }}
            >
              💖
            </motion.span>
          </motion.button>
        ) : null
      )}

      {/* Burst Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="fixed z-50 pointer-events-none text-xl"
            style={{ left: `${particle.x}%`, top: `${particle.y}%` }}
            initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 1.5, 0.8],
              x: Math.cos((particle.angle * Math.PI) / 180) * particle.distance,
              y: Math.sin((particle.angle * Math.PI) / 180) * particle.distance,
              opacity: [1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            {particle.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Marathi Surprise Message */}
      <AnimatePresence>
        {surprise && (
          <motion.div
            className="fixed z-[100] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-strong p-6 md:p-8 rounded-3xl max-w-xs w-[90vw] text-center"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            <motion.div
              className="text-3xl mb-3"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              💝
            </motion.div>
            <p className="text-xl font-handwritten text-fairy-200 leading-relaxed mb-2">
              {surprise.text}
            </p>
            <p className="text-sm font-body text-white/50 italic">
              {surprise.translation}
            </p>
            <motion.div
              className="mt-3 w-12 h-0.5 bg-fairy-400/30 mx-auto rounded-full"
              animate={{ width: [48, 80, 48], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
