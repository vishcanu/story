import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stars } from '@/components/ui/Stars';
import { Fireflies } from '@/components/ui/Fireflies';
import { ShootingStar } from '@/components/ui/ShootingStar';
import { FloatingElement } from '@/components/ui/FloatingElement';
import { NavButton } from '@/components/ui/NavButton';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { PageTransition } from '@/components/ui/PageTransition';
import { Bunny } from '@/components/creatures/Bunny';
import { useAudio } from '@/providers/AudioProvider';

export default function Chapter1() {
  const { playSound } = useAudio();
  const [phase, setPhase] = useState<'sleeping' | 'waking' | 'text' | 'button'>('sleeping');
  const [moonClicks, setMoonClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [bunnyTaps, setBunnyTaps] = useState(0);
  const [showBunnyMessage, setShowBunnyMessage] = useState(false);

  const bunnyMessages = [
    "Psst... she's the one 🐰",
    "I'm nervous... is she reading? 🥺",
    "Tell her she looks beautiful today ✨",
    "My heart does a little hop for her 💕",
    "She makes the stars jealous 🌟",
  ];

  const handleShootingStar = useCallback(() => {
    if (phase === 'sleeping') {
      setTimeout(() => setPhase('waking'), 2000);
      setTimeout(() => setPhase('text'), 3500);
    }
  }, [phase]);

  const handleMoonClick = () => {
    const newCount = moonClicks + 1;
    setMoonClicks(newCount);
    playSound('chime');
    if (newCount >= 5) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 4000);
    }
  };

  const handleBunnyTap = () => {
    if (phase === 'sleeping') return;
    setBunnyTaps((prev) => prev + 1);
    setShowBunnyMessage(true);
    playSound('chime');
    setTimeout(() => setShowBunnyMessage(false), 3000);
  };

  // Start the shooting star sequence after initial render
  useEffect(() => {
    const timer = setTimeout(handleShootingStar, 3000);
    return () => clearTimeout(timer);
  }, [handleShootingStar]);

  const narrativeLines = [
    'Hi Mrunu ❤️',
    '',
    'I made something only for you.',
    '',
    "It isn't just a website.",
    '',
    "It's every thought I couldn't put into words.",
    '',
    "Every 'I miss you' I swallowed.",
    '',
    "Every 'I'm sorry' that never felt enough.",
    '',
    'If you have five minutes...',
    '',
    'Walk with me.',
  ];

  return (
    <PageTransition className="min-h-screen relative overflow-hidden bg-gradient-night">
      {/* Night Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#111936] to-[#1a1a3e]" />

      {/* Stars */}
      <Stars count={150} />

      {/* Shooting Star */}
      <ShootingStar delay={3} />
      <ShootingStar delay={12} className="top-[20%]" />

      {/* Moon (her) */}
      <motion.div
        className="absolute top-[7%] right-[10%] w-24 h-24 cursor-pointer select-none"
        onClick={handleMoonClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute inset-[-40%] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(253,224,71,0.12) 30%, transparent 70%)' }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Moon body */}
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fcd34d] shadow-[0_0_50px_rgba(253,224,71,0.25)]">
          {/* Craters - subtle texture */}
          <div className="absolute top-[22%] left-[28%] w-3 h-3 rounded-full bg-[#fbbf24]/20" />
          <div className="absolute top-[50%] left-[55%] w-2 h-2 rounded-full bg-[#fbbf24]/15" />
          <div className="absolute top-[65%] left-[30%] w-2.5 h-2.5 rounded-full bg-[#fbbf24]/15" />
          {/* Soft face - closed happy eyes */}
          <div className="absolute top-[38%] left-[28%] w-2.5 h-1 rounded-full bg-[#d97706]/40 rotate-[5deg]" 
               style={{ borderRadius: '0 0 50% 50%' }} />
          <div className="absolute top-[38%] right-[28%] w-2.5 h-1 rounded-full bg-[#d97706]/40 -rotate-[5deg]"
               style={{ borderRadius: '0 0 50% 50%' }} />
          {/* Small smile */}
          <div className="absolute top-[55%] left-1/2 -translate-x-1/2 w-3 h-1.5 border-b-[1.5px] border-[#d97706]/30 rounded-b-full" />
          {/* Blush */}
          <div className="absolute top-[48%] left-[18%] w-3 h-2 rounded-full bg-[#fda4af]/20" />
          <div className="absolute top-[48%] right-[18%] w-3 h-2 rounded-full bg-[#fda4af]/20" />
        </div>
      </motion.div>

      {/* Easter Egg Message */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            className="absolute top-[16%] right-[5%] glass-strong p-5 max-w-[16rem] z-50 rounded-2xl"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
          >
            <p className="text-fairy-200 text-base text-center leading-relaxed">
              She doesn't know how beautiful she looks tonight 🌙
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fireflies */}
      <Fireflies count={25} />

      {/* Tree Silhouette */}
      <div className="absolute bottom-0 left-[10%] w-48 h-64 opacity-30">
        <svg viewBox="0 0 200 300" fill="currentColor" className="w-full h-full text-[#1a1a3e]">
          <rect x="90" y="180" width="20" height="120" fill="#2d1b69" />
          <ellipse cx="100" cy="140" rx="70" ry="80" fill="#1a1a3e" />
          <ellipse cx="70" cy="100" rx="40" ry="50" fill="#1a1a3e" />
          <ellipse cx="130" cy="110" rx="35" ry="45" fill="#1a1a3e" />
        </svg>
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0d1117] to-transparent" />

      {/* Bunny */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 cursor-pointer" onClick={handleBunnyTap}>
        <AnimatePresence mode="wait">
          {phase === 'sleeping' && (
            <motion.div
              key="sleeping"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1 }}
            >
              <Bunny sleeping size={130} />
            </motion.div>
          )}
          {(phase === 'waking' || phase === 'text' || phase === 'button') && (
            <motion.div
              key="awake"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <FloatingElement duration={3} distance={5}>
                <Bunny sleeping={false} size={130} />
              </FloatingElement>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bunny Speech Bubble */}
        <AnimatePresence>
          {showBunnyMessage && (
            <motion.div
              className="absolute -top-16 left-1/2 -translate-x-1/2 glass-strong px-4 py-2 rounded-xl whitespace-nowrap z-50"
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.8 }}
            >
              <p className="text-fairy-200 text-sm font-body text-center">
                {bunnyMessages[bunnyTaps % bunnyMessages.length]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-lg opacity-40"
            style={{ left: `${10 + i * 15}%`, bottom: '-5%' }}
            animate={{
              y: [0, -window.innerHeight - 50],
              x: [0, Math.sin(i) * 30, 0],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 3,
              ease: 'linear',
            }}
          >
            {['💕', '🤍', '✨', '💫', '🦋', '🌸'][i]}
          </motion.div>
        ))}
      </div>

      {/* Heart Constellation */}
      <div className="absolute top-[12%] left-[15%] pointer-events-none">
        <svg width="80" height="70" viewBox="0 0 80 70" className="opacity-40">
          {[
            [40, 10], [30, 5], [20, 10], [15, 20], [20, 32], [30, 45], [40, 55],
            [50, 45], [60, 32], [65, 20], [60, 10], [50, 5],
          ].map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={1.5}
              fill="#fda4af"
              animate={{ opacity: [0.3, 1, 0.3], r: [1, 2, 1] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <AnimatePresence>
          {(phase === 'text' || phase === 'button') && (
            <motion.div
              className="text-center max-w-lg mx-auto mb-32"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <TypewriterText
                lines={narrativeLines}
                speed={55}
                lineDelay={800}
                onComplete={() => setPhase('button')}
                className="mb-12"
                lineClassName="text-xl md:text-2xl font-body text-white/90 leading-relaxed"
              />

              {phase === 'button' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  <NavButton to="/the-lost-star">
                    Begin Our Story ✨
                  </NavButton>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating particles at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-fairy-300/30 rounded-full"
            style={{ left: `${10 + i * 12}%`, bottom: '20%' }}
            animate={{
              y: [-20, -60, -20],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
            }}
          />
        ))}
      </div>
    </PageTransition>
  );
}
