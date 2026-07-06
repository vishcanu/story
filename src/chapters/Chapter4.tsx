import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from '@/components/ui/Sparkles';
import { MagicButton } from '@/components/ui/MagicButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { useAudio } from '@/providers/AudioProvider';

const planks = [
  "I didn't always listen.",
  'I reacted when I should have understood.',
  'I let little fights become bigger.',
  'I slowly became emotionally distant.',
  'I know how that must have felt.',
  'No excuses.',
  'Only understanding.',
];

export default function Chapter4() {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [placedPlanks, setPlacedPlanks] = useState<number[]>([]);
  const [currentPlank, setCurrentPlank] = useState(0);

  const handlePlacePlank = () => {
    if (currentPlank >= planks.length) return;
    playSound('click');
    setPlacedPlanks((prev) => [...prev, currentPlank]);
    setCurrentPlank((prev) => prev + 1);
  };

  const isComplete = placedPlanks.length >= planks.length;
  const progress = placedPlanks.length / planks.length;

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e] via-[#16213e] to-[#0f3443]" />

      {/* Chapter Title */}
      <motion.div
        className="relative z-10 pt-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-sm font-body text-white/40 tracking-[0.3em] uppercase">
          Chapter 4
        </h2>
        <h1 className="text-2xl md:text-3xl font-display text-sky-200/80 mt-2">
          Bridge of Understanding
        </h1>
      </motion.div>

      {/* Bridge Scene */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-6 pt-16">
        {/* Water underneath */}
        <div className="absolute bottom-20 left-0 right-0 h-32 overflow-hidden opacity-30">
          <motion.div
            className="w-full h-full bg-gradient-to-r from-blue-900/30 via-blue-600/20 to-blue-900/30"
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Bridge Structure */}
        <div className="relative w-full max-w-xl mx-auto">
          {/* Left cliff */}
          <div className="absolute -left-4 bottom-0 w-16 h-24 bg-gradient-to-t from-stone-800 to-stone-600 rounded-t-lg opacity-60" />
          {/* Right cliff */}
          <div className="absolute -right-4 bottom-0 w-16 h-24 bg-gradient-to-t from-stone-800 to-stone-600 rounded-t-lg opacity-60" />

          {/* Rope */}
          <div className="absolute top-0 left-8 right-8 h-1 bg-amber-800/40 rounded" />
          <div className="absolute top-8 left-8 right-8 h-0.5 bg-amber-800/20 rounded" />

          {/* Planks */}
          <div className="flex flex-col gap-2 py-12">
            {planks.map((plank, index) => {
              const isPlaced = placedPlanks.includes(index);
              return (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <AnimatePresence>
                    {isPlaced ? (
                      <motion.div
                        className="glass p-4 border border-sky-400/20"
                        initial={{ opacity: 0, x: 100, rotateZ: 5 }}
                        animate={{ opacity: 1, x: 0, rotateZ: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                      >
                        <p className="text-white/80 font-body text-center text-sm md:text-base">
                          {plank}
                        </p>
                        {/* Flower bloom */}
                        <motion.div
                          className="absolute -right-3 -top-3 text-lg"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.5, type: 'spring' }}
                        >
                          🌸
                        </motion.div>
                      </motion.div>
                    ) : (
                      <div className="h-14 border border-dashed border-white/10 rounded-xl flex items-center justify-center">
                        <span className="text-white/20 text-sm">
                          {index === currentPlank ? '← Place next plank' : ''}
                        </span>
                      </div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Place Plank Button */}
        {!isComplete && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              className="px-6 py-3 glass border border-sky-400/30 rounded-full font-body text-sky-200 cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlacePlank}
            >
              Place the next plank 🌿
            </motion.button>

            {/* Progress */}
            <div className="mt-4 w-48 h-1.5 bg-white/10 rounded-full mx-auto overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full"
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        )}

        {/* Completion */}
        {isComplete && (
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles count={20} />
            <p className="text-white/70 font-body mb-4 text-lg">
              The bridge is rebuilt. Flowers bloom where cracks once were. 🌸
            </p>
            <MagicButton
              onClick={() => {
                navigate('/treasure-hunt');
              }}
            >
              Cross the Bridge 🌉
            </MagicButton>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
