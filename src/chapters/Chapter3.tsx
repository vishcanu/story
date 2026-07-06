import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Fireflies } from '@/components/ui/Fireflies';
import { CherryBlossoms } from '@/components/ui/CherryBlossoms';
import { Sparkles } from '@/components/ui/Sparkles';
import { MagicButton } from '@/components/ui/MagicButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { Bunny } from '@/components/creatures/Bunny';
import { useAudio } from '@/providers/AudioProvider';

interface MemoryCard {
  id: number;
  text: string;
  subtext: string;
  emoji: string;
}

const memories: MemoryCard[] = [
  {
    id: 1,
    text: 'The first time you said "I love you"',
    subtext: 'My heart stopped. I still feel it every time I remember.',
    emoji: '💕',
  },
  {
    id: 2,
    text: 'When you wore that saree for Ganesh festival',
    subtext: 'You looked like a dream. I couldn\'t stop staring.',
    emoji: '🪷',
  },
  {
    id: 3,
    text: 'Our first time at Zero Degree',
    subtext: 'Cold outside, warm with you. That day was magic.',
    emoji: '❄️',
  },
  {
    id: 4,
    text: 'Our first Mysore trip together',
    subtext: 'Every street, every moment — I carry it with me still.',
    emoji: '🌅',
  },
  {
    id: 5,
    text: 'Darlo... Every laugh we shared',
    subtext: 'Is a treasure I keep close to my heart.',
    emoji: '🦋',
  },
  {
    id: 6,
    text: 'All the little things you did',
    subtext: 'Meant the whole world to me. Always.',
    emoji: '🌟',
  },
];

export default function Chapter3() {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [selectedMemory, setSelectedMemory] = useState<MemoryCard | null>(null);
  const [viewedMemories, setViewedMemories] = useState<Set<number>>(new Set());

  const handleMemoryClick = (memory: MemoryCard) => {
    playSound('chime');
    setSelectedMemory(memory);
    setViewedMemories((prev) => new Set([...prev, memory.id]));
  };

  const allViewed = viewedMemories.size >= memories.length;

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Forest Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0f2027] to-[#1a3a2a]" />

      {/* Forest silhouettes */}
      <div className="absolute bottom-0 left-0 right-0 h-60 pointer-events-none opacity-20">
        <svg viewBox="0 0 1200 300" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,300 L0,200 Q50,150 100,200 Q150,100 200,180 Q250,120 300,190 Q350,80 400,170 Q450,130 500,200 Q550,90 600,180 Q650,140 700,190 Q750,100 800,200 Q850,150 900,180 Q950,110 1000,190 Q1050,140 1100,200 Q1150,160 1200,180 L1200,300 Z" fill="#0d3320" />
        </svg>
      </div>

      <Fireflies count={20} />
      <CherryBlossoms count={12} />

      {/* Chapter Title */}
      <motion.div
        className="relative z-10 pt-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-sm font-body text-white/40 tracking-[0.3em] uppercase">
          Chapter 3
        </h2>
        <h1 className="text-2xl md:text-3xl font-display text-emerald-200/80 mt-2">
          Forest of Memories
        </h1>
      </motion.div>

      {/* Guide Bunny */}
      <motion.div
        className="absolute top-20 right-8 z-20"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <Bunny size={70} />
      </motion.div>

      {/* Memory Cards Grid */}
      <div className="relative z-10 px-6 py-16 max-w-4xl mx-auto">
        <motion.p
          className="text-center text-white/60 font-body mb-10 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Touch each memory to reveal what's inside ✨
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className={`relative glass cursor-pointer p-5 min-h-[140px] flex flex-col items-center justify-center text-center group transition-all duration-300 ${
                viewedMemories.has(memory.id)
                  ? 'border-emerald-400/30 shadow-[0_0_15px_rgba(52,211,153,0.1)]'
                  : 'hover:border-fairy-300/30'
              }`}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleMemoryClick(memory)}
            >
              <motion.span
                className="text-3xl mb-2"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              >
                {memory.emoji}
              </motion.span>
              <p className="text-xs text-white/40 font-body">
                {viewedMemories.has(memory.id) ? 'Remembered ✓' : 'Tap to open'}
              </p>
              
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-fairy-400/5 to-dream-400/5" />
            </motion.div>
          ))}
        </div>

        {/* Selected Memory Modal */}
        <AnimatePresence>
          {selectedMemory && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center px-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMemory(null)}
            >
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <motion.div
                className="relative glass-strong p-8 max-w-sm w-full text-center"
                initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
                transition={{ type: 'spring', damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Sparkles count={8} />
                <motion.span
                  className="text-5xl block mb-4"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {selectedMemory.emoji}
                </motion.span>
                <p className="text-xl font-body text-fairy-200 mb-3">
                  {selectedMemory.text}
                </p>
                <p className="text-base font-body text-white/60">
                  {selectedMemory.subtext}
                </p>
                <motion.div
                  className="mt-6 w-16 h-0.5 bg-gradient-to-r from-transparent via-fairy-400/50 to-transparent mx-auto"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        {allViewed && (
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white/50 font-body mb-6 text-sm">
              Every memory is precious. Every moment was real.
            </p>
            <MagicButton
              onClick={() => {
                navigate('/bridge-of-understanding');
              }}
            >
              Walk Deeper Into The Forest 🌿
            </MagicButton>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
