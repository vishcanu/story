import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { AudioProvider } from '@/providers/AudioProvider';
import Chapter1 from '@/chapters/Chapter1';
import Chapter2 from '@/chapters/Chapter2';
import Chapter3 from '@/chapters/Chapter3';
import Chapter4 from '@/chapters/Chapter4';
import Chapter5 from '@/chapters/Chapter5';
import Chapter6 from '@/chapters/Chapter6';
import Chapter7 from '@/chapters/Chapter7';
import FinalChapter from '@/chapters/FinalChapter';
import { CursorMagic } from '@/components/ui/CursorMagic';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AudioProvider>
          <CursorMagic />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Chapter1 />} />
            <Route path="/the-lost-star" element={<Chapter2 />} />
            <Route path="/forest-of-memories" element={<Chapter3 />} />
            <Route path="/bridge-of-understanding" element={<Chapter4 />} />
            <Route path="/treasure-hunt" element={<Chapter5 />} />
            <Route path="/memory-puzzle" element={<Chapter6 />} />
            <Route path="/secret-letter" element={<Chapter7 />} />
            <Route path="/forever" element={<FinalChapter />} />
          </Routes>
        </AudioProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
