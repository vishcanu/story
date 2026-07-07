import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Stars } from '@/components/ui/Stars';
import { CherryBlossoms } from '@/components/ui/CherryBlossoms';
import { FloatingElement } from '@/components/ui/FloatingElement';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { PageTransition } from '@/components/ui/PageTransition';
import { Bunny } from '@/components/creatures/Bunny';
import { Fox } from '@/components/creatures/Fox';
import { useAudio } from '@/providers/AudioProvider';

interface Lantern {
  id: number;
  x: number;
  delay: number;
  size: number;
  duration: number;
}

export default function FinalChapter() {
  const { playSound } = useAudio();
  const [phase, setPhase] = useState<'lanterns' | 'sorry' | 'love' | 'promise' | 'clicked' | 'sunrise'>('lanterns');
  const [lanterns, setLanterns] = useState<Lantern[]>([]);
  const [sorryComplete, setSorryComplete] = useState(false);
  const [loveComplete, setLoveComplete] = useState(false);
  const [promiseComplete, setPromiseComplete] = useState(false);

  useEffect(() => {
    const generated: Lantern[] = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      delay: Math.random() * 5,
      size: Math.random() * 18 + 22,
      duration: Math.random() * 8 + 10,
    }));
    setLanterns(generated);
    setTimeout(() => setPhase('sorry'), 3500);
  }, []);

  const handleClick = () => {
    playSound('success');
    setPhase('clicked');

    const duration = 5000;
    const end = Date.now() + duration;
    const colors = ['#f43f5e', '#d946ef', '#fbbf24', '#34d399', '#60a5fa'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60 + Math.random() * 60,
        spread: 55,
        origin: { x: Math.random(), y: Math.random() * 0.4 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    setTimeout(() => setPhase('sunrise'), 5000);
  };

  const sorryLines = [
    'Mrunu...',
    '',
    "I'm sorry.",
    '',
    "Not just for one thing.",
    '',
    "For every time you felt alone while I was right there.",
    '',
    "For choosing comfort over effort.",
    '',
    "For the silence that should have been conversations.",
    '',
    "For making you doubt something that was always real.",
    '',
    "You deserved better from me.",
    '',
    "And I see that now. Clearly.",
  ];

  const loveLines = [
    'But Mio...',
    '',
    "Through all the distance,",
    '',
    "through all the silence,",
    '',
    "one thing never changed:",
    '',
    "I love you.",
    '',
    "I loved you then. I love you now.",
    '',
    "I will love you in every version of tomorrow.",
  ];

  const promiseLines = [
    'Bimba...',
    '',
    "Can we try again?",
    '',
    "Not the old way.",
    '',
    "Better. Slower. With more care.",
    '',
    "More flowers. More attention.",
    '',
    "More of the love you always deserved.",
  ];

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: phase === 'sunrise'
            ? 'linear-gradient(to bottom, #1a0a1e, #2d1028, #3d1a2a, #1a0a1e)'
            : phase === 'clicked'
            ? 'linear-gradient(to bottom, #1a1040, #2d1b69, #3b1a5e)'
            : 'linear-gradient(to bottom, #0a0e1a, #111936, #1a1a3e)',
        }}
        transition={{ duration: 4 }}
      />

      {/* Stars */}
      <motion.div animate={{ opacity: phase === 'sunrise' ? 0 : 1 }} transition={{ duration: 3 }}>
        <Stars count={100} />
      </motion.div>

      {/* Lanterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {lanterns.map((lantern) => (
          <motion.div
            key={lantern.id}
            className="absolute"
            style={{ left: `${lantern.x}%`, bottom: '-10%' }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: [0, -(window.innerHeight + 200)],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: lantern.duration,
              delay: lantern.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div
              className="rounded-full"
              style={{
                width: lantern.size,
                height: lantern.size * 1.3,
                background: 'radial-gradient(ellipse, rgba(251, 191, 36, 0.8), rgba(249, 115, 22, 0.5), transparent)',
                boxShadow: '0 0 12px rgba(251, 191, 36, 0.3)',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* SORRY PHASE */}
      <AnimatePresence>
        {phase === 'sorry' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="max-w-md mx-auto text-center max-h-[70vh] overflow-y-auto scrollbar-hide">
              <TypewriterText
                lines={sorryLines}
                speed={40}
                lineDelay={500}
                onComplete={() => setSorryComplete(true)}
                className="mb-8"
                lineClassName="text-lg md:text-xl font-body text-white/85 leading-relaxed text-center"
              />

              {sorryComplete && (
                <motion.button
                  className="mt-4 px-6 py-3 rounded-full bg-white/5 border border-white/20 text-white/70 font-body cursor-pointer hover:bg-white/10 transition-all"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setPhase('love')}
                >
                  I need to tell you something else...
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOVE PHASE */}
      <AnimatePresence>
        {phase === 'love' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="max-w-md mx-auto text-center max-h-[70vh] overflow-y-auto scrollbar-hide">
              <TypewriterText
                lines={loveLines}
                speed={45}
                lineDelay={600}
                onComplete={() => setLoveComplete(true)}
                className="mb-8"
                lineClassName="text-lg md:text-2xl font-body text-fairy-200/90 leading-relaxed text-center"
              />

              {loveComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                >
                  <motion.p
                    className="text-3xl md:text-4xl font-display text-fairy-200 mb-8"
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    I Love You ❤️
                  </motion.p>
                  <motion.button
                    className="px-6 py-3 rounded-full bg-fairy-500/10 border border-fairy-400/30 text-fairy-200 font-body cursor-pointer hover:bg-fairy-500/20 transition-all"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPhase('promise')}
                  >
                    One last thing, Kanmani...
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PROMISE PHASE */}
      <AnimatePresence>
        {phase === 'promise' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="max-w-md mx-auto text-center max-h-[70vh] overflow-y-auto scrollbar-hide">
              <TypewriterText
                lines={promiseLines}
                speed={45}
                lineDelay={600}
                onComplete={() => setPromiseComplete(true)}
                className="mb-8"
                lineClassName="text-xl md:text-2xl font-body text-white/90 leading-relaxed text-center"
              />

              {promiseComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.5, type: 'spring', damping: 15 }}
                >
                  <motion.button
                    className="relative px-10 py-5 rounded-full font-body font-semibold text-xl text-white cursor-pointer overflow-hidden bg-gradient-to-r from-fairy-400 via-dream-400 to-fairy-500 shadow-[0_0_30px_rgba(251,113,133,0.4)]"
                    whileHover={{ scale: 1.08, boxShadow: '0 0 50px rgba(251, 113, 133, 0.6)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClick}
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(251, 113, 133, 0.3)',
                        '0 0 40px rgba(251, 113, 133, 0.6)',
                        '0 0 20px rgba(251, 113, 133, 0.3)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ['-200%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <span className="relative z-10">❤️ Let's Begin Again</span>
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CELEBRATION */}
      <AnimatePresence>
        {phase === 'clicked' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <CherryBlossoms count={20} />

            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, delay: 0.5 }}
            >
              <motion.p
                className="text-3xl md:text-4xl font-display text-fairy-200"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨ A new chapter begins ✨
              </motion.p>
              <motion.p
                className="text-lg font-body text-white/60 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                This time, I won't let go.
              </motion.p>
            </motion.div>

            <motion.div
              className="flex items-end gap-2 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <FloatingElement duration={3} distance={5}>
                <Bunny size={80} />
              </FloatingElement>
              <motion.div
                animate={{ x: [-5, 0, -5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Fox size={75} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUNRISE */}
      <AnimatePresence>
        {phase === 'sunrise' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.5 }}
          >
            {/* Soft ambient glow */}
            <motion.div
              className="absolute top-[20%] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-20"
              style={{
                background: 'radial-gradient(circle, rgba(244,63,94,0.4), transparent 70%)',
              }}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.2 }}
              transition={{ duration: 4, ease: 'easeOut' }}
            />

            {/* Final message */}
            <motion.div
              className="text-center relative z-10 max-w-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 2 }}
            >
              <p className="text-2xl md:text-3xl font-display text-white/90 font-light tracking-wide mb-6">
                Our Little Universe
              </p>
              <motion.div
                className="w-12 h-px bg-white/20 mx-auto mb-6"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 3, duration: 1.5 }}
              />
              <motion.p
                className="text-sm font-body text-white/50 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5, duration: 2 }}
              >
                Made with everything I have,<br />only for you.
              </motion.p>
              <motion.p
                className="text-xs font-body text-white/30 mt-8 tracking-widest uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5, duration: 2 }}
              >
                — always yours, Mio
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
