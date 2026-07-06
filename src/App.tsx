import { createBrowserRouter, RouterProvider, Outlet, useLocation } from 'react-router-dom';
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

function RootLayout() {
  return (
    <ThemeProvider>
      <AudioProvider>
        <CursorMagic />
        <ScrollToTop />
        <Outlet />
      </AudioProvider>
    </ThemeProvider>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Chapter1 /> },
      { path: '/the-lost-star', element: <Chapter2 /> },
      { path: '/forest-of-memories', element: <Chapter3 /> },
      { path: '/bridge-of-understanding', element: <Chapter4 /> },
      { path: '/treasure-hunt', element: <Chapter5 /> },
      { path: '/memory-puzzle', element: <Chapter6 /> },
      { path: '/secret-letter', element: <Chapter7 /> },
      { path: '/forever', element: <FinalChapter /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
