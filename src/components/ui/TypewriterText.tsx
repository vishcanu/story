import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TypewriterTextProps {
  lines: string[];
  speed?: number;
  lineDelay?: number;
  onComplete?: () => void;
  className?: string;
  lineClassName?: string;
}

export function TypewriterText({
  lines,
  speed = 45,
  lineDelay = 1200,
  onComplete,
  className = '',
  lineClassName = '',
}: TypewriterTextProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleComplete = useCallback(() => {
    setIsComplete(true);
    onComplete?.();
  }, [onComplete]);

  // Auto-scroll to bottom as new content appears
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [displayedLines, currentChar]);

  useEffect(() => {
    if (isComplete) return;
    if (currentLine >= lines.length) {
      handleComplete();
      return;
    }

    const line = lines[currentLine]!;

    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setCurrentChar((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, line]);
        setCurrentLine((prev) => prev + 1);
        setCurrentChar(0);
      }, lineDelay);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, lines, speed, lineDelay, isComplete, handleComplete]);

  const currentText = currentLine < lines.length ? lines[currentLine]!.slice(0, currentChar) : '';

  return (
    <div ref={containerRef} className={`space-y-4 ${className}`}>
      <AnimatePresence>
        {displayedLines.map((line, idx) => (
          <motion.p
            key={`line-${idx}`}
            className={`${lineClassName}`}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
          >
            {line}
          </motion.p>
        ))}
      </AnimatePresence>
      {!isComplete && currentLine < lines.length && (
        <motion.p
          className={lineClassName}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {currentText}
          <motion.span
            className="inline-block w-0.5 h-5 bg-fairy-300 ml-1 align-middle"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.p>
      )}
    </div>
  );
}
