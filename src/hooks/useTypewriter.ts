import { useState, useEffect, useCallback } from 'react';

interface TypewriterOptions {
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}

export function useTypewriter(text: string, options: TypewriterOptions = {}) {
  const { speed = 50, delay = 0, onComplete } = options;
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const start = useCallback(() => {
    setIsStarted(true);
    setDisplayText('');
    setIsComplete(false);
  }, []);

  const reset = useCallback(() => {
    setDisplayText('');
    setIsComplete(false);
    setIsStarted(false);
  }, []);

  useEffect(() => {
    if (!isStarted) return;

    const timeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
          setIsComplete(true);
          onComplete?.();
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, speed, delay, isStarted, onComplete]);

  return { displayText, isComplete, start, reset, isStarted };
}
