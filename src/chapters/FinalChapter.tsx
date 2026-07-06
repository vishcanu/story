import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Stars } from '@/components/ui/Stars';
import { Sparkles } from '@/components/ui/Sparkles';
import { CherryBlossoms } from '@/components/ui/CherryBlossoms';
import { FloatingElement } from '@/components/ui/FloatingElement';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { PageTransition } from '@/components/ui/PageTransition';
import { Bunny } from '@/components/creatures/Bunny';
import { Fox } from '@/components/creatures/Fox';
import { useAudio } from '@/providers/AudioProvider';

interface Lantern {
  id: number;
  x: number;
  delay: number;
  size: number;
  duration: number;
}

export default function FinalChapter() {
  const { playSound } = useAudio();
  const [phase, setPhase] = useState<'lanterns' | 'text' | 'question' | 'clicked' | 'sunrise'>('lanterns');
  const [lanterns, setLanterns] = useState<Lantern[]>([]);
  const [textComplete, setTextComplete] = useState(false);

  useEffect(() => {
    const generated: Lantern[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      delay: Math.random() * 5,
      size: Math.random() * 20 + 25,
      duration: Math.random() * 8 + 10,
    }));
    setLanterns(generated);

    // Sequence
    setTimeout(() => setPhase('text'), 4000);
  }, []);

  const handleClick = () => {
    playSound('success');
    setPhase('clicked');

    // Fireworks
    const duration = 5000;
    const end = Date.now() + duration;
    const colors = ['#f43f5e', '#d946ef', '#fbbf24', '#34d399', '#60a5fa'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60 + Math.random() * 60,
        spread: 55,
        origin: { x: Math.random(), y: Math.random() * 0.4 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => setPhase('sunrise'), 5000);
  };

  const iLoveYouLines = [
    'I Love You ❤️',
  ];

  const questionLines = [
    'Kanmani...',
    '',
    'Will you let us write...',
    '',
    'The next chapter together?',
  ];

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background - transitions from night to sunrise */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: phase === 'sunrise'
            ? 'linear-gradient(to bottom, #fbbf24, #f97316, #fb7185, #8b5cf6)'
            : 'linear-gradient(to bottom, #0a0e1a, #111936, #1a1a3e)',
        }}
        transition={{ duration: 4 }}
      />

      {/* Stars (hide during sunrise) */}
      <motion.div animate={{ opacity: phase === 'sunrise' ? 0 : 1 }} transition={{ duration: 3 }}>
        <Stars count={120} />
      </motion.div>

      {/* Lanterns */}
      <AnimatePresence>
        {(phase === 'lanterns' || phase === 'text' || phase === 'question') && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {lanterns.map((lantern) => (
              <motion.div
                key={lantern.id}
                className="absolute"
                style={{ left: `${lantern.x}%`, bottom: '-10%' }}
                initial={{ y: 0, opacity: 0 }}
                animate={{
                  y: [0, -(window.innerHeight + 200)],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: lantern.duration,
                  delay: lantern.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <div
                  className="rounded-full"
                  style={{
                    width: lantern.size,
                    height: lantern.size * 1.3,
                    background: 'radial-gradient(ellipse, rgba(251, 191, 36, 0.9), rgba(249, 115, 22, 0.6), transparent)',
                    boxShadow: '0 0 15px rgba(251, 191, 36, 0.4)',
                  }}
                />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Stars forming "I Love You" */}
      <AnimatePresence>
        {phase === 'text' && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
            >
              <TypewriterText
                lines={iLoveYouLines}
                speed={100}
                lineDelay={0}
                onComplete={() => {
                  setTimeout(() => setPhase('question'), 3000);
                }}
                lineClassName="text-4xl md:text-6xl font-display text-glow text-fairy-200 font-bold"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question Phase */}
      <AnimatePresence>
        {phase === 'question' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <TypewriterText
              lines={questionLines}
              speed={60}
              lineDelay={1500}
              onComplete={() => setTextComplete(true)}
              className="text-center mb-12"
              lineClassName="text-2xl md:text-3xl font-body text-white/90 leading-relaxed"
            />

            {textComplete && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1, type: 'spring', damping: 15 }}
              >
                <motion.button
                  className="relative px-10 py-5 rounded-full font-body font-semibold text-xl text-white cursor-pointer overflow-hidden bg-gradient-to-r from-fairy-400 via-dream-400 to-fairy-500 shadow-[0_0_30px_rgba(251,113,133,0.4)]"
                  whileHover={{ scale: 1.08, boxShadow: '0 0 50px rgba(251, 113, 133, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClick}
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(251, 113, 133, 0.3)',
                      '0 0 40px rgba(251, 113, 133, 0.6)',
                      '0 0 20px rgba(251, 113, 133, 0.3)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ['-200%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <span className="relative z-10">❤️ Let's Begin Again</span>
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clicked - Celebration */}
      <AnimatePresence>
        {phase === 'clicked' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Sparkles count={40} />
            <CherryBlossoms count={20} />

            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, delay: 0.5 }}
            >
              <motion.p
                className="text-4xl md:text-5xl font-display text-fairy-200 text-glow"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨ A new chapter begins ✨
              </motion.p>
            </motion.div>

            {/* Bunny hugs fox */}
            <motion.div
              className="flex items-end gap-2 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <FloatingElement duration={3} distance={5}>
                <Bunny size={80} />
              </FloatingElement>
              <motion.div
                animate={{ x: [-5, 0, -5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Fox size={75} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sunrise Phase */}
      <AnimatePresence>
        {phase === 'sunrise' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            <CherryBlossoms count={25} />

            {/* Sun */}
            <motion.div
              className="absolute top-[15%] left-1/2 -translate-x-1/2 w-32 h-32 rounded-full"
              style={{
                background: 'radial-gradient(circle, #fbbf24, #f97316, transparent)',
                boxShadow: '0 0 80px rgba(251, 191, 36, 0.6)',
              }}
              initial={{ scale: 0, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 3, ease: 'easeOut' }}
            />

            {/* Final message */}
            <motion.div
              className="text-center relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.5 }}
            >
              <motion.p
                className="text-3xl md:text-4xl font-display text-white font-bold mb-4"
                animate={{ textShadow: ['0 0 10px rgba(255,255,255,0.5)', '0 0 30px rgba(255,255,255,0.8)', '0 0 10px rgba(255,255,255,0.5)'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Our Little Universe ❤️
              </motion.p>
              <p className="text-xl font-body text-white/80 mt-4">
                A new dawn. A fresh start.
              </p>
              <p className="text-lg font-handwritten text-warmth-200 mt-6">
                Made with all my love, for you only.
              </p>
            </motion.div>

            {/* Creatures together */}
            <motion.div
              className="flex items-end gap-4 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 1 }}
            >
              <FloatingElement duration={4} distance={3} delay={0}>
                <Bunny size={70} />
              </FloatingElement>
              <FloatingElement duration={4} distance={3} delay={0.5}>
                <Fox size={65} />
              </FloatingElement>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
