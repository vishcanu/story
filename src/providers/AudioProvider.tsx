import { createContext, useContext, useRef, useCallback, type ReactNode } from 'react';
import { Howl } from 'howler';

interface AudioContextType {
  playSound: (sound: 'click' | 'magic' | 'success' | 'whoosh' | 'chime') => void;
  playBgMusic: () => void;
  stopBgMusic: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

const SOUNDS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  magic: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
  whoosh: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  chime: 'https://assets.mixkit.co/active_storage/sfx/2004/2004-preview.mp3',
};

export function AudioProvider({ children }: { children: ReactNode }) {
  const bgMusicRef = useRef<Howl | null>(null);
  const soundCache = useRef<Map<string, Howl>>(new Map());

  const playSound = useCallback((sound: keyof typeof SOUNDS) => {
    const url = SOUNDS[sound];
    if (!url) return;

    let howl = soundCache.current.get(sound);
    if (!howl) {
      howl = new Howl({ src: [url], volume: 0.3 });
      soundCache.current.set(sound, howl);
    }
    howl.play();
  }, []);

  const playBgMusic = useCallback(() => {
    if (!bgMusicRef.current) {
      bgMusicRef.current = new Howl({
        src: ['https://assets.mixkit.co/active_storage/sfx/123/123-preview.mp3'],
        loop: true,
        volume: 0.15,
      });
    }
    bgMusicRef.current.play();
  }, []);

  const stopBgMusic = useCallback(() => {
    bgMusicRef.current?.stop();
  }, []);

  return (
    <AudioContext.Provider value={{ playSound, playBgMusic, stopBgMusic }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
}
