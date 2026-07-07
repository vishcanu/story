import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fireflies } from '@/components/ui/Fireflies';
import { NavButton } from '@/components/ui/NavButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { useAudio } from '@/providers/AudioProvider';

interface Surprise {
  id: string;
  emoji: string;
  label: string;
  note: string;
  petName: string;
  items: { id: number; x: number; y: number; found: boolean }[];
  bgColor: string;
}

const surprises: Surprise[] = [
  {
    id: 'flowers',
    emoji: '🌷',
    label: 'Find the hidden flowers',
    petName: 'Mio',
    note: "Mio... every flower I see reminds me of you. Not because you're delicate — because you make everything around you more beautiful just by existing.",
    items: Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: 12 + Math.random() * 72,
      y: 12 + Math.random() * 65,
      found: false,
    })),
    bgColor: 'from-pink-950/30 to-rose-950/20',
  },
  {
    id: 'butterflies',
    emoji: '🦋',
    label: 'Catch the butterflies',
    petName: 'Bimba',
    note: "Bimba... you're my little one with the biggest heart. The way you light up when you're happy? That's what I want to protect forever.",
    items: Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 75,
      y: 15 + Math.random() * 60,
      found: false,
    })),
    bgColor: 'from-violet-950/30 to-purple-950/20',
  },
  {
    id: 'stars',
    emoji: '⭐',
    label: 'Collect the surprise stars',
    petName: 'Kanmani',
    note: "Kanmani... here's my promise: more random surprises. More flowers for no reason. More attention when you least expect it. More of everything you deserve.",
    items: Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 14 + Math.random() * 70,
      y: 18 + Math.random() * 55,
      found: false,
    })),
    bgColor: 'from-amber-950/30 to-yellow-950/20',
  },
];

export default function Chapter5() {
  const { playSound } = useAudio();
  const [currentSurprise, setCurrentSurprise] = useState(0);
  const [items, setItems] = useState(surprises[0]!.items);
  const [showNote, setShowNote] = useState(false);
  const [completedSurprises, setCompletedSurprises] = useState<string[]>([]);
  const [noteText, setNoteText] = useState('');
  const [notePetName, setNotePetName] = useState('');

  const surprise = surprises[currentSurprise]!;
  const allFound = items.every((item) => item.found);
  const allComplete = completedSurprises.length >= surprises.length;

  const handleItemClick = useCallback((itemId: number) => {
    playSound('chime');
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, found: true } : item))
    );
  }, [playSound]);

  useEffect(() => {
    if (allFound && !completedSurprises.includes(surprise.id)) {
      playSound('success');
      setNoteText(surprise.note);
      setNotePetName(surprise.petName);
      setTimeout(() => setShowNote(true), 800);
      setCompletedSurprises((prev) => [...prev, surprise.id]);
    }
  }, [allFound, surprise, completedSurprises, playSound]);

  const handleNextSurprise = () => {
    setShowNote(false);
    if (currentSurprise < surprises.length - 1) {
      const next = currentSurprise + 1;
      setCurrentSurprise(next);
      setItems(surprises[next]!.items);
    }
  };

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background - magical garden */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0f1a2e] to-[#12261a]" />

      {/* Floating petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-sm opacity-30"
            style={{ left: `${5 + i * 12}%`, top: '-5%' }}
            animate={{
              y: [0, window.innerHeight + 50],
              x: [0, Math.sin(i * 2) * 40, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: 'linear',
            }}
          >
            {['🌸', '🌺', '🌷', '💮', '🪻', '🌼', '🏵️', '🌹'][i]}
          </motion.div>
        ))}
      </div>

      <Fireflies count={12} />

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
        <h1 className="text-2xl md:text-3xl font-display text-fairy-200/80 mt-2">
          Surprises Hidden For You
        </h1>
        <motion.p
          className="text-xs text-white/30 font-body mt-2 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Because you deserve more attention than I ever gave ❤️
        </motion.p>
      </motion.div>

      {/* Game Area */}
      <div className="relative z-10 px-6 pt-10">
        {!allComplete ? (
          <>
            {/* Current Surprise info */}
            <motion.div
              className="text-center mb-5"
              key={surprise.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-3xl">{surprise.emoji}</span>
              <p className="text-white/70 font-body mt-2">{surprise.label}</p>
              <p className="text-white/40 text-sm font-body mt-1">
                {items.filter((i) => i.found).length} / {items.length} found
              </p>
            </motion.div>

            {/* Progress */}
            <div className="flex gap-2 justify-center mb-5">
              {surprises.map((s, i) => (
                <div
                  key={s.id}
                  className={`px-3 py-1 rounded-full text-xs font-body ${
                    completedSurprises.includes(s.id)
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : i === currentSurprise
                      ? 'bg-fairy-500/20 text-fairy-200 border border-fairy-400/30'
                      : 'bg-white/5 text-white/30 border border-white/10'
                  }`}
                >
                  {s.emoji} {s.petName}
                </div>
              ))}
            </div>

            {/* Item Area */}
            <div className={`relative w-full max-w-lg mx-auto h-[45vh] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b ${surprise.bgColor}`}>
              {/* Magical backdrop */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />

              {items.map((item) => (
                <AnimatePresence key={item.id}>
                  {!item.found ? (
                    <motion.button
                      className="absolute cursor-pointer z-10"
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0.3, 0.8, 0.3],
                        scale: [0.8, 1.1, 0.8],
                      }}
                      exit={{ opacity: 0, scale: 2, transition: { duration: 0.3 } }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: item.id * 0.5 }}
                      whileHover={{ scale: 1.4, opacity: 1 }}
                      onClick={() => handleItemClick(item.id)}
                    >
                      <span className="text-2xl md:text-3xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                        {surprise.emoji}
                      </span>
                    </motion.button>
                  ) : (
                    <motion.div
                      className="absolute z-10 pointer-events-none"
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      initial={{ scale: 1 }}
                      animate={{ scale: 0, opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-xl">✨</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}

              {/* All found celebration */}
              {allFound && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.span
                    className="text-5xl"
                    animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    💝
                  </motion.span>
                </motion.div>
              )}
            </div>
          </>
        ) : (
          /* All Surprises Complete */
          <motion.div
            className="text-center pt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              className="text-5xl mb-6"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              💐
            </motion.div>
            <p className="text-lg font-body text-white/80 mb-2">
              You found every surprise, Mio.
            </p>
            <p className="text-base font-body text-white/50 mb-2">
              But these are just the beginning.
            </p>
            <p className="text-sm font-body text-white/40 mb-8 italic">
              More flowers. More attention. More of me showing up for you. That's my promise, Bimba. ❤️
            </p>
            <NavButton to="/memory-puzzle">
              Continue the Journey ✨
            </NavButton>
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
              <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
              <motion.div
                className="relative rounded-3xl p-8 max-w-sm w-full text-center border border-white/10 backdrop-blur-xl bg-gradient-to-b from-white/10 to-white/5"
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 18 }}
              >
                <motion.span
                  className="text-4xl block mb-2"
                  initial={{ rotate: -20 }}
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💌
                </motion.span>
                <p className="text-xs text-white/40 font-body mb-3 uppercase tracking-wider">
                  A note for {notePetName}
                </p>
                <p className="text-base md:text-lg font-body text-white/85 leading-relaxed italic">
                  "{noteText}"
                </p>
                <motion.button
                  className="mt-6 px-5 py-2.5 rounded-full bg-fairy-500/10 border border-fairy-300/30 text-fairy-200 font-body text-sm cursor-pointer hover:bg-fairy-500/20 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleNextSurprise}
                >
                  {currentSurprise < surprises.length - 1 ? 'Next Surprise 🎁' : 'Open the last gift ✨'}
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
