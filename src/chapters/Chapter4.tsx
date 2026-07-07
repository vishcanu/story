import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavButton } from '@/components/ui/NavButton';
import { PageTransition } from '@/components/ui/PageTransition';
import { useAudio } from '@/providers/AudioProvider';

interface Understanding {
  sheFelt: string;
  iNowKnow: string;
  emoji: string;
}

const understandings: Understanding[] = [
  {
    sheFelt: 'She felt like she was the only one trying.',
    iNowKnow: "I thought things were fine. They weren't. I just wasn't paying attention.",
    emoji: '💔',
  },
  {
    sheFelt: 'She needed me to ask how she was — and mean it.',
    iNowKnow: 'I stopped asking. I assumed. That was my biggest failure.',
    emoji: '🥀',
  },
  {
    sheFelt: 'She felt invisible in her own relationship.',
    iNowKnow: "I was present physically, absent emotionally. That's worse than not being there at all.",
    emoji: '👻',
  },
  {
    sheFelt: 'She cried alone more than I know.',
    iNowKnow: "And I hate that. I hate that she had to carry pain I should have shared.",
    emoji: '🌧️',
  },
  {
    sheFelt: 'She started protecting herself from me.',
    iNowKnow: "Because I gave her reasons to. I made love feel unsafe. That breaks me.",
    emoji: '🛡️',
  },
  {
    sheFelt: "She wondered if I still loved her.",
    iNowKnow: "I never stopped. Not for a single second. I just forgot to show it. And that's on me.",
    emoji: '🕯️',
  },
];

export default function Chapter4() {
  const { playSound } = useAudio();
  const [currentStep, setCurrentStep] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [showUnderstanding, setShowUnderstanding] = useState(false);

  const handleReveal = () => {
    if (currentStep >= understandings.length) return;
    playSound('click');
    setRevealed((prev) => [...prev, currentStep]);
    setShowUnderstanding(false);
    // Show "I now know" after a beat
    setTimeout(() => setShowUnderstanding(true), 1500);
  };

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
    setShowUnderstanding(false);
  };

  const isComplete = currentStep >= understandings.length;
  const current = understandings[currentStep];

  return (
    <PageTransition className="min-h-screen relative overflow-hidden">
      {/* Background - deep emotional blue/indigo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#0f1630] to-[#151a3a]" />

      {/* Subtle water reflection at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
        <motion.div
          className="w-full h-full bg-gradient-to-t from-blue-900/15 to-transparent"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-2 w-12 h-[1px] bg-sky-400/20 rounded-full"
            style={{ left: `${15 + i * 18}%` }}
            animate={{ opacity: [0, 0.4, 0], scaleX: [0.5, 1, 0.5] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </div>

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
        <motion.p
          className="text-xs text-white/30 font-body mt-2 italic max-w-xs mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          To rebuild, I first need to see what I broke
        </motion.p>
      </motion.div>

      {/* Progress bridge visual */}
      <div className="relative z-10 mt-6 px-8 max-w-md mx-auto">
        <div className="flex items-center gap-1">
          {understandings.map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 h-1 rounded-full"
              animate={{
                backgroundColor: revealed.includes(i) ? '#38bdf8' : 'rgba(255,255,255,0.1)',
                boxShadow: revealed.includes(i) ? '0 0 8px rgba(56,189,248,0.4)' : 'none',
              }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-white/30">her side</span>
          <span className="text-[10px] text-white/30">my side</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[65vh] px-6">
        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key={`step-${currentStep}`}
              className="w-full max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* What she felt */}
              {revealed.includes(currentStep) ? (
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl mt-1">{current!.emoji}</span>
                    <div className="flex-1 bg-white/5 border border-fairy-400/20 rounded-2xl rounded-tl-none p-5">
                      <p className="text-sm text-white/40 font-body mb-1">What she felt:</p>
                      <p className="text-base md:text-lg font-body text-fairy-200/90 leading-relaxed">
                        {current!.sheFelt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="mb-6 text-center py-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.span
                    className="text-4xl block mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {current!.emoji}
                  </motion.span>
                  <p className="text-white/30 text-sm font-body">
                    Step {currentStep + 1} of {understandings.length}
                  </p>
                </motion.div>
              )}

              {/* What I now understand */}
              <AnimatePresence>
                {showUnderstanding && revealed.includes(currentStep) && (
                  <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="flex items-start gap-3 justify-end">
                      <div className="flex-1 bg-sky-950/40 border border-sky-400/20 rounded-2xl rounded-tr-none p-5">
                        <p className="text-sm text-white/40 font-body mb-1">What I now understand:</p>
                        <p className="text-base md:text-lg font-body text-sky-200/90 leading-relaxed">
                          {current!.iNowKnow}
                        </p>
                      </div>
                      <span className="text-2xl mt-1">🪞</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action button */}
              <div className="text-center">
                {!revealed.includes(currentStep) ? (
                  <motion.button
                    className="px-6 py-3 bg-white/5 border border-white/15 rounded-full font-body text-white/70 cursor-pointer hover:bg-white/10 hover:border-white/25 transition-all"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleReveal}
                  >
                    Reveal this truth
                  </motion.button>
                ) : showUnderstanding ? (
                  <motion.button
                    className="px-6 py-3 bg-sky-500/10 border border-sky-400/30 rounded-full font-body text-sky-200 cursor-pointer hover:bg-sky-500/20 transition-all"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleNext}
                  >
                    {currentStep < understandings.length - 1 ? 'Next understanding →' : 'I see it all now'}
                  </motion.button>
                ) : null}
              </div>
            </motion.div>
          ) : (
            /* Completion */
            <motion.div
              key="complete"
              className="text-center max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="text-4xl mb-6"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🌉
              </motion.div>
              <p className="text-lg font-body text-white/80 mb-3 leading-relaxed">
                I see it now, Mrunu.
              </p>
              <p className="text-base font-body text-white/50 mb-2 leading-relaxed">
                Every silence I kept was a plank I removed from our bridge.
              </p>
              <p className="text-base font-body text-white/50 mb-8 leading-relaxed">
                But understanding is the first step to rebuilding.
              </p>
              <NavButton to="/treasure-hunt">
                Cross the Bridge 🌉
              </NavButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
