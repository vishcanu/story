import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';

interface NavButtonProps {
  children: ReactNode;
  to: string;
  className?: string;
}

export function NavButton({ children, to, className = '' }: NavButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(to);
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className={`
        inline-block px-8 py-4 rounded-full font-body font-semibold text-lg
        bg-gradient-to-r from-fairy-400 via-dream-400 to-fairy-500
        text-white shadow-lg shadow-fairy-500/30
        hover:scale-105 hover:shadow-[0_0_30px_rgba(251,113,133,0.5)]
        active:scale-95 transition-all duration-200 ease-out
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
}
