import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Stars } from '@/components/ui/Stars';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { NavButton } from '@/components/ui/NavButton';
import { PageTransition } from '@/components/ui/PageTransition';

export default function Chapter2() {
  const [phase, setPhase] = useState<'drifting' | 'narration' | 'complete'>('drifting');
  const [, setStarGlow] = useState(0.3);

  useEffect(() => {
    const timer = setTimeout(() => setPhase('narration'), 4000);
    return () => clearTimeout(timer);
  }, []);

  const narrativeLines = [
    'Kanmani...',
    '',
    'I need to be honest with you.',
    '',
    "It wasn't one big fight.",
    '',
    "It was slow.",
    '',
    'A distance that crept in... quietly.',
    '',
    'I told myself I was giving you space.',
    '',
    'But what I was really doing...',
    '',
    'was letting you feel alone.',
    '',
    'I chose silence when you needed words.',
    '',
    'I chose comfort when you needed effort.',
    '',
    'I confused "not fighting" with "being okay."',
    '',
    "We weren't okay.",
    '',
    'And I should have seen it sooner.',
    '',
    "I'm sorry, Mrunu.",
    '',
    "Not for one moment — but for every small moment I let slip away.",
  ];

  const handleNarrationComplete = () => {
    setPhase('complete');
    setStarGlow(1);
  };

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background that warms when complete */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: phase === 'complete'
            ? 'linear-gradient(to bottom, #0f172a, #1e1b4b, #312e81)'
            : 'linear-gradient(to bottom, #030712, #060a14, #0a0e1a)',
        }}
        transition={{ duration: 3 }}
      />

      <Stars count={60} />

      {/* Two stars drifting apart — visual metaphor */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {/* Her star */}
        <motion.div
          className="absolute"
          initial={{ top: '18%', left: '48%' }}
          animate={
            phase === 'drifting'
              ? { top: '15%', left: '35%' }
              : phase === 'complete'
              ? { top: '16%', left: '44%' }
              : { top: '15%', left: '35%' }
          }
          transition={{ duration: phase === 'drifting' ? 3.5 : 2, ease: 'easeInOut' }}
        >
          <motion.div
            animate={{ filter: `drop-shadow(0 0 12px rgba(251, 113, 133, 0.8))` }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M12 2L14.09 8.26L20.18 8.87L15.54 12.93L16.91 18.97L12 16.08L7.09 18.97L8.46 12.93L3.82 8.87L9.91 8.26L12 2Z" fill="#fda4af" />
            </svg>
          </motion.div>
          <motion.p
            className="text-[10px] text-fairy-300/60 font-body mt-1 text-center"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            her
          </motion.p>
        </motion.div>

        {/* His star */}
        <motion.div
          className="absolute"
          initial={{ top: '20%', left: '52%' }}
          animate={
            phase === 'drifting'
              ? { top: '25%', left: '65%' }
              : phase === 'complete'
              ? { top: '18%', left: '50%' }
              : { top: '25%', left: '65%' }
          }
          transition={{ duration: phase === 'drifting' ? 3.5 : 2, ease: 'easeInOut' }}
        >
          <motion.div
            animate={{ filter: `drop-shadow(0 0 12px rgba(147, 197, 253, 0.8))` }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M12 2L14.09 8.26L20.18 8.87L15.54 12.93L16.91 18.97L12 16.08L7.09 18.97L8.46 12.93L3.82 8.87L9.91 8.26L12 2Z" fill="#93c5fd" />
            </svg>
          </motion.div>
          <motion.p
            className="text-[10px] text-blue-300/60 font-body mt-1 text-center"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          >
            me
          </motion.p>
        </motion.div>

        {/* Fading connection line between stars */}
        <svg className="absolute inset-0 w-full h-full">
          <motion.line
            x1="38%"
            y1="18%"
            x2="62%"
            y2="23%"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="0.5"
            strokeDasharray="4 4"
            animate={{
              opacity: phase === 'drifting' ? [0.3, 0.1] : phase === 'complete' ? [0.1, 0.5] : 0.1,
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      </motion.div>

      {/* Narration Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Chapter Title */}
        <motion.div
          className="text-center mb-6"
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
          <motion.p
            className="text-xs text-white/30 font-body mt-2 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Two stars that slowly forgot they were in the same sky
          </motion.p>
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
              speed={45}
              lineDelay={600}
              onComplete={handleNarrationComplete}
              className="mb-8 max-h-[50vh] overflow-y-auto scrollbar-hide"
              lineClassName="text-lg md:text-xl font-body text-white/85 leading-relaxed text-center"
            />

            {phase === 'complete' && (
              <motion.div
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <p className="text-white/40 text-sm font-body mb-4 italic">
                  The stars are still here. They just need to find each other again.
                </p>
                <NavButton to="/forest-of-memories">
                  Continue Walking ✨
                </NavButton>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Soft ambient dust */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/10"
            style={{ left: `${10 + i * 12}%`, bottom: '10%' }}
            animate={{
              y: [-10, -50, -10],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 1.5,
            }}
          />
        ))}
      </div>
    </PageTransition>
  );
}
