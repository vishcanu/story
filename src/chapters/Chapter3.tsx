import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fireflies } from '@/components/ui/Fireflies';
import { CherryBlossoms } from '@/components/ui/CherryBlossoms';
import { NavButton } from '@/components/ui/NavButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { useAudio } from '@/providers/AudioProvider';

interface MemoryCard {
  id: number;
  text: string;
  subtext: string;
  emoji: string;
  color: string;
}

const memories: MemoryCard[] = [
  {
    id: 1,
    text: 'The first time you said "I love you"',
    subtext: 'My whole world stopped. Three words. And suddenly everything made sense. I replay that moment more than you know.',
    emoji: '💕',
    color: 'from-pink-500/20 to-rose-500/20',
  },
  {
    id: 2,
    text: 'That saree you wore for Ganesh festival',
    subtext: "You walked in and I forgot how to breathe. You didn't just wear it — you became a painting. My painting.",
    emoji: '🪷',
    color: 'from-orange-500/20 to-amber-500/20',
  },
  {
    id: 3,
    text: 'Zero Degree — our first cold together',
    subtext: "Freezing hands, warm hearts. I remember thinking — this girl makes even the cold feel like home.",
    emoji: '❄️',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 4,
    text: 'Our Mysore trip — just us, no world',
    subtext: "Every street we walked, every chai we shared, every silence that wasn't awkward. That trip lives in my chest.",
    emoji: '🌅',
    color: 'from-purple-500/20 to-violet-500/20',
  },
  {
    id: 5,
    text: 'Every late night call that went too long',
    subtext: '"Just 5 more minutes" turned into 2 hours. Your sleepy voice saying goodnight was the best part of my day.',
    emoji: '🌙',
    color: 'from-indigo-500/20 to-blue-500/20',
  },
  {
    id: 6,
    text: 'Darlo — every laugh that echoes still',
    subtext: "Nobody makes me laugh like you. Nobody. That sound of your laughter? It's the closest thing to music I know.",
    emoji: '🦋',
    color: 'from-teal-500/20 to-emerald-500/20',
  },
  {
    id: 7,
    text: 'The little things only I noticed',
    subtext: 'How you scrunch your nose when you think. How you hold my hand tighter in crowds. How you care so quietly it breaks me.',
    emoji: '✨',
    color: 'from-warmth-500/20 to-yellow-500/20',
  },
  {
    id: 8,
    text: 'Every moment I took for granted',
    subtext: "I didn't know ordinary days with you were actually the best days of my life. I know now.",
    emoji: '🥀',
    color: 'from-rose-500/20 to-red-500/20',
  },
];

export default function Chapter3() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#071415] via-[#0a1f1a] to-[#0d2818]" />

      {/* Layered forest silhouettes */}
      <div className="absolute bottom-0 left-0 right-0 h-72 pointer-events-none">
        <svg viewBox="0 0 1200 300" className="w-full h-full opacity-15" preserveAspectRatio="none">
          <path d="M0,300 L0,180 Q60,120 120,180 Q180,60 240,160 Q300,100 360,170 Q420,50 480,150 Q540,110 600,170 Q660,70 720,160 Q780,120 840,170 Q900,80 960,160 Q1020,110 1080,180 Q1140,130 1200,160 L1200,300 Z" fill="#0d3320" />
        </svg>
        <svg viewBox="0 0 1200 300" className="absolute bottom-0 w-full h-full opacity-25" preserveAspectRatio="none">
          <path d="M0,300 L0,220 Q80,180 160,220 Q240,150 320,200 Q400,170 480,210 Q560,140 640,200 Q720,170 800,220 Q880,160 960,200 Q1040,180 1120,220 Q1160,200 1200,210 L1200,300 Z" fill="#0a2619" />
        </svg>
      </div>

      {/* Glowing mushrooms on ground */}
      <div className="absolute bottom-8 left-0 right-0 pointer-events-none">
        {[12, 28, 55, 72, 88].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0"
            style={{ left: `${pos}%` }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.8 }}
          >
            <div className="w-3 h-4 bg-emerald-400/30 rounded-full blur-sm" />
          </motion.div>
        ))}
      </div>

      <Fireflies count={25} />
      <CherryBlossoms count={8} />

      {/* Chapter Title */}
      <motion.div
        className="relative z-10 pt-8 pb-4 text-center"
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
        <motion.p
          className="text-xs text-white/30 font-body mt-2 italic max-w-xs mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Every tree here holds something we lived together
        </motion.p>
      </motion.div>

      {/* Memory Cards */}
      <div className="relative z-10 px-4 pb-16 max-w-lg mx-auto">
        <motion.p
          className="text-center text-white/50 font-body mb-6 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Tap a memory to unfold it 🍃
        </motion.p>

        {/* Progress indicator */}
        <div className="flex justify-center gap-1.5 mb-6">
          {memories.map((m) => (
            <motion.div
              key={m.id}
              className={`w-2 h-2 rounded-full ${
                viewedMemories.has(m.id) ? 'bg-emerald-400' : 'bg-white/15'
              }`}
              animate={viewedMemories.has(m.id) ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className={`relative cursor-pointer rounded-2xl p-4 min-h-[120px] flex flex-col items-center justify-center text-center backdrop-blur-md border transition-all duration-300 ${
                viewedMemories.has(memory.id)
                  ? 'border-emerald-400/30 bg-emerald-950/30'
                  : 'border-white/10 bg-white/5 hover:border-emerald-300/30 hover:bg-white/10'
              }`}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleMemoryClick(memory)}
            >
              {/* Soft glow background */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${memory.color} opacity-50`} />
              
              <motion.span
                className="text-3xl mb-2 relative z-10"
                animate={
                  viewedMemories.has(memory.id)
                    ? {}
                    : { y: [0, -3, 0] }
                }
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {memory.emoji}
              </motion.span>
              <p className="text-[11px] text-white/50 font-body relative z-10 leading-tight">
                {viewedMemories.has(memory.id) ? memory.text.slice(0, 30) + '...' : 'Tap to remember'}
              </p>

              {/* Viewed checkmark */}
              {viewedMemories.has(memory.id) && (
                <motion.div
                  className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-400/80 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                >
                  <span className="text-[8px]">✓</span>
                </motion.div>
              )}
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
              <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
              <motion.div
                className={`relative rounded-3xl p-8 max-w-sm w-full text-center border border-white/10 backdrop-blur-xl bg-gradient-to-b from-white/10 to-white/5`}
                initial={{ scale: 0.85, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 22 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Color accent */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${selectedMemory.color} opacity-30`} />

                <motion.span
                  className="text-5xl block mb-5 relative z-10"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  {selectedMemory.emoji}
                </motion.span>
                <p className="text-lg font-body text-white/90 mb-4 relative z-10 leading-relaxed">
                  {selectedMemory.text}
                </p>
                <p className="text-sm font-body text-white/60 relative z-10 leading-relaxed italic">
                  "{selectedMemory.subtext}"
                </p>
                
                <motion.p
                  className="mt-5 text-xs text-white/30 relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  tap anywhere to close
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          {allViewed && (
            <motion.p
              className="text-white/40 font-body mb-4 text-sm italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              You remembered them all. So did I. Every single day.
            </motion.p>
          )}
          <NavButton to="/bridge-of-understanding">
            Walk Deeper Into The Forest 🌿
          </NavButton>
        </motion.div>
      </div>
    </PageTransition>
  );
}
