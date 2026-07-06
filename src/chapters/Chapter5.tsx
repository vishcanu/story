import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Fireflies } from '@/components/ui/Fireflies';
import { MagicButton } from '@/components/ui/MagicButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { Bunny } from '@/components/creatures/Bunny';
import { Fox } from '@/components/creatures/Fox';
import { Bear } from '@/components/creatures/Bear';
import { useAudio } from '@/providers/AudioProvider';

interface Challenge {
  id: string;
  emoji: string;
  label: string;
  note: string;
  items: { id: number; x: number; y: number; found: boolean }[];
}

const challenges: Challenge[] = [
  {
    id: 'stars',
    emoji: '⭐',
    label: 'Collect Stars',
    note: "Cupcake... You're still my favourite person.",
    items: Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: 15 + Math.random() * 70,
      y: 15 + Math.random() * 60,
      found: false,
    })),
  },
  {
    id: 'flowers',
    emoji: '🌸',
    label: 'Find Flowers',
    note: 'Honey... Thank you for every moment you stayed.',
    items: Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 75,
      y: 20 + Math.random() * 55,
      found: false,
    })),
  },
  {
    id: 'hearts',
    emoji: '❤️',
    label: 'Find Hidden Hearts',
    note: 'Darling... I still believe our story deserves another chapter.',
    items: Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 12 + Math.random() * 72,
      y: 18 + Math.random() * 58,
      found: false,
    })),
  },
];

export default function Chapter5() {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [items, setItems] = useState(challenges[0]!.items);
  const [showNote, setShowNote] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);
  const [noteText, setNoteText] = useState('');

  const challenge = challenges[currentChallenge]!;
  const allFound = items.every((item) => item.found);
  const allComplete = completedChallenges.length >= challenges.length;

  const handleItemClick = useCallback((itemId: number) => {
    playSound('chime');
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, found: true } : item))
    );
  }, [playSound]);

  useEffect(() => {
    if (allFound && !completedChallenges.includes(challenge.id)) {
      playSound('success');
      setNoteText(challenge.note);
      setTimeout(() => setShowNote(true), 800);
      setCompletedChallenges((prev) => [...prev, challenge.id]);
    }
  }, [allFound, challenge, completedChallenges, playSound]);

  const handleNextChallenge = () => {
    setShowNote(false);
    if (currentChallenge < challenges.length - 1) {
      const next = currentChallenge + 1;
      setCurrentChallenge(next);
      setItems(challenges[next]!.items);
    }
  };

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Forest Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#132a13] to-[#1a3a2a]" />

      <Fireflies count={15} />

      {/* Chapter Title */}
      <motion.div
        className="relative z-10 pt-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-sm font-body text-white/40 tracking-[0.3em] uppercase">
          Chapter 5
        </h2>
        <h1 className="text-2xl md:text-3xl font-display text-emerald-200/80 mt-2">
          Treasure Hunt
        </h1>
      </motion.div>

      {/* Creatures */}
      <motion.div
        className="absolute bottom-4 left-4 z-20"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Bunny size={60} />
      </motion.div>
      <motion.div
        className="absolute bottom-4 right-4 z-20"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Fox size={55} />
      </motion.div>
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Bear size={50} />
      </motion.div>

      {/* Game Area */}
      <div className="relative z-10 px-6 pt-16">
        {!allComplete ? (
          <>
            {/* Current Challenge */}
            <motion.div
              className="text-center mb-6"
              key={challenge.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-3xl">{challenge.emoji}</span>
              <p className="text-white/70 font-body mt-2">{challenge.label}</p>
              <p className="text-white/40 text-sm font-body mt-1">
                Found: {items.filter((i) => i.found).length} / {items.length}
              </p>
            </motion.div>

            {/* Challenge Progress */}
            <div className="flex gap-2 justify-center mb-6">
              {challenges.map((c, i) => (
                <div
                  key={c.id}
                  className={`w-3 h-3 rounded-full ${
                    completedChallenges.includes(c.id)
                      ? 'bg-emerald-400'
                      : i === currentChallenge
                      ? 'bg-fairy-400'
                      : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Item Area */}
            <div className="relative w-full max-w-lg mx-auto h-[50vh] glass rounded-3xl overflow-hidden">
              {/* Forest interior background */}
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/40 to-emerald-900/20" />

              {items.map((item) => (
                <AnimatePresence key={item.id}>
                  {!item.found && (
                    <motion.button
                      className="absolute cursor-pointer z-10"
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0.4, 0.9, 0.4],
                        scale: [0.8, 1.1, 0.8],
                      }}
                      exit={{ opacity: 0, scale: 2, transition: { duration: 0.3 } }}
                      transition={{ duration: 3, repeat: Infinity }}
                      whileHover={{ scale: 1.3, opacity: 1 }}
                      onClick={() => handleItemClick(item.id)}
                    >
                      <span className="text-2xl md:text-3xl filter drop-shadow-lg">
                        {challenge.emoji}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              ))}

              {/* Found effect */}
              {allFound && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="text-5xl">✨</span>
                </motion.div>
              )}
            </div>
          </>
        ) : (
          /* All Challenges Complete */
          <motion.div
            className="text-center pt-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              className="text-6xl mb-6"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🏆
            </motion.div>
            <p className="text-white/70 font-body text-lg mb-8">
              You found every treasure. Just like you are mine. 💫
            </p>
            <MagicButton
              onClick={() => {
                navigate('/memory-puzzle');
              }}
            >
              Continue the Journey ✨
            </MagicButton>
          </motion.div>
        )}

        {/* Note Reveal */}
        <AnimatePresence>
          {showNote && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center px-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <motion.div
                className="relative glass-strong p-8 max-w-sm w-full text-center"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <motion.span
                  className="text-4xl block mb-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💌
                </motion.span>
                <p className="text-xl font-handwritten text-fairy-200 leading-relaxed">
                  {noteText}
                </p>
                <motion.button
                  className="mt-6 px-5 py-2 rounded-full glass border border-fairy-300/20 text-fairy-200 font-body text-sm cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNextChallenge}
                >
                  {currentChallenge < challenges.length - 1 ? 'Next Challenge ✨' : 'Continue ✨'}
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
