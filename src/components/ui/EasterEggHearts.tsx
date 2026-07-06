import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HiddenHeart {
  id: number;
  x: number;
  y: number;
  found: boolean;
}

export function EasterEggHearts() {
  const [hearts, setHearts] = useState<HiddenHeart[]>([]);
  const [foundCount, setFoundCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const generated: HiddenHeart[] = [
      { id: 0, x: 5, y: 30, found: false },
      { id: 1, x: 92, y: 45, found: false },
      { id: 2, x: 8, y: 75, found: false },
      { id: 3, x: 88, y: 15, found: false },
      { id: 4, x: 50, y: 90, found: false },
    ];
    setHearts(generated);
  }, []);

  const handleFind = (id: number) => {
    setHearts((prev) =>
      prev.map((h) => (h.id === id ? { ...h, found: true } : h))
    );
    const newCount = foundCount + 1;
    setFoundCount(newCount);
    if (newCount >= 5) {
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 5000);
    }
  };

  return (
    <>
      {hearts.map((heart) =>
        !heart.found ? (
          <motion.button
            key={heart.id}
            className="fixed z-[100] cursor-pointer opacity-[0.08] hover:opacity-80 transition-opacity duration-500"
            style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
            onClick={() => handleFind(heart.id)}
            whileHover={{ scale: 1.5 }}
            whileTap={{ scale: 0.8 }}
          >
            <span className="text-xl">💗</span>
          </motion.button>
        ) : null
      )}

      <AnimatePresence>
        {showMessage && (
          <motion.div
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[200] glass-strong p-8 text-center max-w-xs"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <p className="text-2xl mb-2">💝</p>
            <p className="font-handwritten text-xl text-fairy-200">
              You found all hidden hearts!
            </p>
            <p className="font-body text-sm text-white/60 mt-2">
              Just like how you found your way into mine.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
