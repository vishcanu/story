import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from '@/components/ui/Sparkles';
import { CherryBlossoms } from '@/components/ui/CherryBlossoms';
import { MagicButton } from '@/components/ui/MagicButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { useAudio } from '@/providers/AudioProvider';

const letterLines = [
  'Mrunu...',
  '',
  "If saying 'I'm sorry'",
  'could heal every tear,',
  '',
  "I would've said it a million times.",
  '',
  "But I know it doesn't work like that.",
  '',
  "That's why I built this little world.",
  '',
  'Every animation.',
  'Every page.',
  'Every tiny detail.',
  'Every line.',
  'Every flower.',
  'Every star.',
  'Every heartbeat.',
  '',
  'Was made while thinking about you.',
  '',
  'Not because I wanted to win.',
  'Not because I wanted to convince you.',
  '',
  'But because I wanted you to know...',
  '',
  'You are worth every bit of effort.',
  '',
  'If rebuilding your trust takes time...',
  '',
  "I'll walk every step.",
  '',
  'Not because I have to.',
  'Because I want to.',
  '',
  'Because I love you.',
];

export default function Chapter7() {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [letterPhase, setLetterPhase] = useState<'sealed' | 'opening' | 'reading' | 'done'>('sealed');

  const handleOpen = () => {
    playSound('magic');
    setLetterPhase('opening');
    setTimeout(() => setLetterPhase('reading'), 1500);
  };

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e] via-[#2d1b69] to-[#1a1a3e]" />

      <CherryBlossoms count={8} />

      {/* Chapter Title */}
      <motion.div
        className="relative z-10 pt-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-sm font-body text-white/40 tracking-[0.3em] uppercase">
          Chapter 7
        </h2>
        <h1 className="text-2xl md:text-3xl font-display text-fairy-200/80 mt-2">
          Secret Letter
        </h1>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6">
        <AnimatePresence mode="wait">
          {letterPhase === 'sealed' && (
            <motion.div
              key="envelope"
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              {/* Envelope */}
              <motion.div
                className="relative cursor-pointer mx-auto w-64 h-44 md:w-80 md:h-52"
                whileHover={{ scale: 1.05, rotateZ: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Envelope body */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-100 to-rose-50 shadow-2xl" />
                {/* Envelope flap */}
                <div className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden rounded-t-2xl">
                  <div
                    className="w-full h-full bg-gradient-to-br from-rose-200 to-rose-100"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  />
                </div>
                {/* Wax seal */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg z-10"
                  animate={{
                    boxShadow: [
                      '0 0 10px rgba(239, 68, 68, 0.3)',
                      '0 0 25px rgba(239, 68, 68, 0.6)',
                      '0 0 10px rgba(239, 68, 68, 0.3)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-2xl">❤️</span>
                </motion.div>
                {/* Heart decoration */}
                <div className="absolute bottom-3 right-4 text-sm text-rose-300 font-handwritten">
                  For you only
                </div>
              </motion.div>

              <motion.p
                className="mt-8 text-white/50 font-body"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Tap the envelope to open 💌
              </motion.p>
            </motion.div>
          )}

          {letterPhase === 'opening' && (
            <motion.div
              key="opening"
              className="text-center"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="text-6xl"
                animate={{ rotateY: [0, 180, 360], scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5 }}
              >
                💌
              </motion.div>
            </motion.div>
          )}

          {(letterPhase === 'reading' || letterPhase === 'done') && (
            <motion.div
              key="letter"
              className="w-full max-w-md mx-auto"
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1 }}
            >
              <Sparkles count={10} />

              {/* Paper */}
              <motion.div
                className="relative bg-gradient-to-b from-amber-50 to-orange-50 rounded-2xl p-8 md:p-10 shadow-2xl max-h-[65vh] overflow-y-auto scrollbar-hide"
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                {/* Paper texture lines */}
                <div className="absolute inset-x-8 top-8 bottom-8 opacity-[0.03] pointer-events-none">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <div key={i} className="h-7 border-b border-blue-300" />
                  ))}
                </div>

                {/* Letter content */}
                <div className="relative space-y-2">
                  {letterLines.map((line, index) => (
                    <motion.p
                      key={index}
                      className={`font-handwritten text-lg md:text-xl leading-relaxed ${
                        line === '' ? 'h-4' : 'text-stone-700'
                      } ${index === 0 ? 'text-2xl text-fairy-600 font-bold' : ''} ${
                        line === 'Because I love you.' ? 'text-xl font-bold text-fairy-600 mt-2' : ''
                      }`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.12, duration: 0.4 }}
                      onAnimationComplete={() => {
                        if (index === letterLines.length - 1) {
                          setLetterPhase('done');
                        }
                      }}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>
              </motion.div>

              {/* Continue button */}
              {letterPhase === 'done' && (
                <div className="text-center mt-8">
                  <MagicButton
                    onClick={() => {
                      navigate('/forever');
                    }}
                  >
                    One Last Thing... ✨
                  </MagicButton>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
