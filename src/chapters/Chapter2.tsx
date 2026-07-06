import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Stars } from '@/components/ui/Stars';
import { Sparkles } from '@/components/ui/Sparkles';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { MagicButton } from '@/components/ui/MagicButton';
import { PageTransition } from '@/components/ui/PageTransition';

export default function Chapter2() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'falling' | 'narration' | 'glow' | 'complete'>('falling');
  const [starGlow, setStarGlow] = useState(0.3);

  // Start narration after star falls
  useEffect(() => {
    const timer = setTimeout(() => setPhase('narration'), 3500);
    return () => clearTimeout(timer);
  }, []);

  const narrativeLines = [
    'Kanmani...',
    '',
    'Six months ago...',
    '',
    'I made a mistake.',
    '',
    'Not because I stopped loving you.',
    '',
    'But because I failed to understand what you were feeling.',
    '',
    'A misunderstanding became silence.',
    '',
    'Silence became distance.',
    '',
    'Distance slowly became pain.',
    '',
    'If I could go back,',
    '',
    'I would choose to understand you first.',
  ];

  const handleNarrationComplete = () => {
    setPhase('complete');
    setStarGlow(1);
  };

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Dark background that lightens */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: phase === 'complete'
            ? 'linear-gradient(to bottom, #0f172a, #1e1b4b, #312e81)'
            : 'linear-gradient(to bottom, #030712, #0a0e1a, #111827)',
        }}
        transition={{ duration: 3 }}
      />

      {/* Stars - fewer and dimmer initially */}
      <Stars count={80} />

      {/* Falling Star */}
      <motion.div
        className="absolute z-30"
        initial={{ top: '5%', left: '60%', scale: 1 }}
        animate={
          phase === 'falling'
            ? {
                top: '20%',
                left: '50%',
                scale: 0.6,
                opacity: [1, 0.8, 0.5],
              }
            : { top: '20%', left: '50%', scale: 0.6 }
        }
        transition={{ duration: 3, ease: 'easeIn' }}
      >
        <motion.div
          className="relative"
          animate={{
            filter: `drop-shadow(0 0 ${starGlow * 20}px rgba(253, 224, 71, ${starGlow}))`,
          }}
          transition={{ duration: 2 }}
        >
          <svg width="60" height="60" viewBox="0 0 24 24" className="text-warmth-300">
            <motion.path
              d="M12 2L14.09 8.26L20.18 8.87L15.54 12.93L16.91 18.97L12 16.08L7.09 18.97L8.46 12.93L3.82 8.87L9.91 8.26L12 2Z"
              fill="currentColor"
              animate={{ opacity: [starGlow, starGlow + 0.2, starGlow] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>
          {/* Trail */}
          {phase === 'falling' && (
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-32 -mt-32"
              style={{
                background: 'linear-gradient(to top, rgba(253, 224, 71, 0.5), transparent)',
              }}
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 2, delay: 1 }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Sparkles appear when star regains glow */}
      {phase === 'complete' && <Sparkles count={30} />}

      {/* Narration Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Chapter Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <h2 className="text-sm font-body text-white/40 tracking-[0.3em] uppercase">
            Chapter 2
          </h2>
          <h1 className="text-2xl md:text-3xl font-display text-fairy-200/80 mt-2">
            The Lost Star
          </h1>
        </motion.div>

        {(phase === 'narration' || phase === 'complete') && (
          <motion.div
            className="max-w-md mx-auto text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <TypewriterText
              lines={narrativeLines}
              speed={50}
              lineDelay={700}
              onComplete={handleNarrationComplete}
              className="mb-12"
              lineClassName="text-lg md:text-xl font-body text-white/85 leading-relaxed text-center"
            />

            {phase === 'complete' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <MagicButton
                  onClick={() => {
                    navigate('/forest-of-memories');
                  }}
                >
                  Continue Walking ✨
                </MagicButton>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Ambient particles */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-dream-400/20"
            style={{ left: `${15 + i * 15}%`, bottom: '10%' }}
            animate={{
              y: [-10, -40, -10],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 1.2,
            }}
          />
        ))}
      </div>
    </PageTransition>
  );
}
