import { useEffect } from 'react';

interface GameKeyboardShortcutsProps {
  togglePlay: () => void;
  handleRewind: (seconds: number) => void;
}

export function useGameKeyboardShortcuts({
  togglePlay,
  handleRewind,
}: GameKeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shift + Space - Play/Pause
      if (e.shiftKey && e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      }
      // Shift + Left Arrow - Rewind 2s
      else if (e.shiftKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        handleRewind(2);
      }
      // Alt + Shift + Left Arrow - Rewind 5s
      else if (e.altKey && e.shiftKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        handleRewind(5);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, handleRewind]);
}
