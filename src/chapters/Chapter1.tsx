import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Stars } from '@/components/ui/Stars';
import { Fireflies } from '@/components/ui/Fireflies';
import { ShootingStar } from '@/components/ui/ShootingStar';
import { FloatingElement } from '@/components/ui/FloatingElement';
import { MagicButton } from '@/components/ui/MagicButton';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { PageTransition } from '@/components/ui/PageTransition';
import { Bunny } from '@/components/creatures/Bunny';
import { useAudio } from '@/providers/AudioProvider';

export default function Chapter1() {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [phase, setPhase] = useState<'sleeping' | 'waking' | 'text' | 'button'>('sleeping');
  const [moonClicks, setMoonClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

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

      {/* Moon - Easter Egg */}
      <motion.div
        className="absolute top-[8%] right-[12%] w-20 h-20 cursor-pointer select-none"
        onClick={handleMoonClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          boxShadow: ['0 0 30px rgba(253, 224, 71, 0.2)', '0 0 50px rgba(253, 224, 71, 0.4)', '0 0 30px rgba(253, 224, 71, 0.2)'],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-warmth-100 to-warmth-200 shadow-[0_0_40px_rgba(253,224,71,0.3)]" />
        <div className="absolute top-2 right-3 w-6 h-6 rounded-full bg-gradient-to-br from-[#0a0e1a] to-[#111936]" />
      </motion.div>

      {/* Easter Egg Message */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            className="absolute top-[15%] right-[5%] glass-strong p-6 max-w-xs z-50"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
          >
            <p className="text-fairy-200 handwritten text-xl text-center">
              You found a secret! ✨<br />
              The moon remembers every night I thought of you 🌙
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
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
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
                  <MagicButton
                    onClick={() => {
                      navigate('/the-lost-star');
                    }}
                  >
                    Begin Our Story ✨
                  </MagicButton>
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
