import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Sparkles } from '@/components/ui/Sparkles';
import { MagicButton } from '@/components/ui/MagicButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { BurstingHearts } from '@/components/ui/BurstingHearts';
import { useAudio } from '@/providers/AudioProvider';

interface PuzzlePiece {
  id: number;
  correctPos: number;
  currentPos: number;
  row: number;
  col: number;
}

const PUZZLE_IMAGE = '/mrunallghibli.jpg';
const GRID_SIZE = 3;

export default function Chapter6() {
  const navigate = useNavigate();
  const { playSound } = useAudio();
  const totalPieces = GRID_SIZE * GRID_SIZE;

  const initialPieces = useMemo(() => {
    const pieces: PuzzlePiece[] = Array.from({ length: totalPieces }, (_, i) => ({
      id: i,
      correctPos: i,
      currentPos: i,
      row: Math.floor(i / GRID_SIZE),
      col: i % GRID_SIZE,
    }));

    // Fisher-Yates shuffle on positions
    const positions = pieces.map((p) => p.currentPos);
    for (let i = positions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [positions[i], positions[j]] = [positions[j]!, positions[i]!];
    }
    return pieces.map((p, i) => ({ ...p, currentPos: positions[i]! }));
  }, [totalPieces]);

  const [pieces, setPieces] = useState<PuzzlePiece[]>(initialPieces);
  const [selected, setSelected] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const handlePieceClick = (clickedId: number) => {
    if (isComplete) return;

    if (selected === null) {
      setSelected(clickedId);
      playSound('click');
    } else {
      if (selected === clickedId) {
        setSelected(null);
        return;
      }
      playSound('click');
      setPieces((prev) => {
        const newPieces = prev.map((p) => {
          if (p.id === selected) {
            const other = prev.find((o) => o.id === clickedId)!;
            return { ...p, currentPos: other.currentPos };
          }
          if (p.id === clickedId) {
            const other = prev.find((o) => o.id === selected)!;
            return { ...p, currentPos: other.currentPos };
          }
          return p;
        });

        const complete = newPieces.every((p) => p.currentPos === p.correctPos);
        if (complete) {
          setTimeout(() => {
            setIsComplete(true);
            playSound('success');
            confetti({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.5 },
              colors: ['#f43f5e', '#d946ef', '#fbbf24', '#34d399', '#fb7185'],
            });
          }, 400);
        }

        return newPieces;
      });
      setSelected(null);
    }
  };

  const correctCount = pieces.filter((p) => p.currentPos === p.correctPos).length;

  const getPieceStyle = (pieceId: number) => {
    const row = Math.floor(pieceId / GRID_SIZE);
    const col = pieceId % GRID_SIZE;
    return {
      backgroundImage: `url(${PUZZLE_IMAGE})`,
      backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
      backgroundPosition: `${(col / (GRID_SIZE - 1)) * 100}% ${(row / (GRID_SIZE - 1)) * 100}%`,
    };
  };

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e] via-[#2d1b69] to-[#1a1a2e]" />

      <BurstingHearts />

      <motion.div
        className="relative z-10 pt-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-sm font-body text-white/40 tracking-[0.3em] uppercase">
          Chapter 6
        </h2>
        <h1 className="text-2xl md:text-3xl font-display text-dream-200/80 mt-2">
          Memory Puzzle
        </h1>
        <p className="text-sm font-handwritten text-fairy-300/60 mt-1">
          तुझ्यासाठी, फक्त तुझ्यासाठी ❤️
        </p>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6">
        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div key="puzzle" className="flex flex-col items-center" exit={{ opacity: 0, scale: 0.9 }}>
              <motion.p
                className="text-white/60 font-body mb-2 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Tap two pieces to swap. Reveal who's hiding 💜
              </motion.p>

              <p className="text-white/40 text-sm font-body mb-3">
                {correctCount} / {totalPieces} in place
              </p>

              <div className="w-56 h-1.5 bg-white/10 rounded-full mb-5 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-fairy-400 to-dream-400 rounded-full"
                  animate={{ width: `${(correctCount / totalPieces) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              {/* Puzzle Grid with Image Pieces */}
              <div className="grid grid-cols-3 gap-1.5 w-[270px] h-[360px] md:w-[300px] md:h-[400px] rounded-2xl overflow-hidden p-1.5 glass">
                {[...pieces]
                  .sort((a, b) => a.currentPos - b.currentPos)
                  .map((piece) => (
                    <motion.button
                      key={piece.id}
                      className={`
                        relative rounded-lg cursor-pointer overflow-hidden
                        ${selected === piece.id ? 'ring-2 ring-fairy-300 z-10' : ''}
                        ${piece.currentPos === piece.correctPos ? 'ring-1 ring-emerald-400/50' : ''}
                      `}
                      style={getPieceStyle(piece.id)}
                      whileHover={{ scale: 1.06, zIndex: 10 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handlePieceClick(piece.id)}
                      layout
                      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    >
                      {piece.currentPos !== piece.correctPos && (
                        <div className="absolute inset-0 bg-black/15" />
                      )}
                      {selected === piece.id && (
                        <motion.div
                          className="absolute inset-0 bg-fairy-400/20 border-2 border-fairy-300 rounded-lg"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                      {piece.currentPos === piece.correctPos && (
                        <motion.div
                          className="absolute top-1 right-1 w-4 h-4 bg-emerald-400/90 rounded-full flex items-center justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring' }}
                        >
                          <span className="text-[8px] text-white font-bold">✓</span>
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
              </div>

              <motion.p
                className="text-white/30 text-xs font-body mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                ✨ Someone special is hiding in this puzzle
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="complete"
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Sparkles count={30} />

              {/* Revealed Full Image */}
              <motion.div
                className="relative w-[270px] h-[360px] md:w-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(251,113,133,0.3)] mb-6 mx-auto"
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ delay: 0.3, duration: 1, type: 'spring' }}
              >
                <img
                  src={PUZZLE_IMAGE}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 rounded-3xl ring-2 ring-fairy-300/30 ring-inset" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                />
                <motion.p
                  className="absolute bottom-4 left-0 right-0 text-center font-handwritten text-lg text-white"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2 }}
                >
                  माझी सुंदर Mrunu ❤️
                </motion.p>
              </motion.div>

              {/* Marathi message */}
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.8 }}
              >
                <p className="text-2xl font-handwritten text-fairy-200 mb-1">
                  तू माझं सर्वस्व आहेस ❤️
                </p>
                <p className="text-sm font-body text-white/50">
                  You are my everything
                </p>
              </motion.div>

              {/* Birds */}
              <div className="absolute top-16 left-0 right-0 pointer-events-none">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-lg"
                    style={{ top: `${10 + i * 8}%`, left: '-5%' }}
                    animate={{ x: ['0vw', '110vw'] }}
                    transition={{ duration: 4 + i, delay: i * 0.5, repeat: Infinity, repeatDelay: 8 }}
                  >
                    🕊️
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3 }}
              >
                <MagicButton
                  onClick={() => {
                    navigate('/secret-letter');
                  }}
                >
                  Open the Secret Letter 💌
                </MagicButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
