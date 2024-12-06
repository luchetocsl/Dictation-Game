import { useEffect } from 'react';

interface GameKeyboardShortcutsProps {
  togglePlay: () => void;
  handleRewind: (seconds: number) => void;
  toggleShowAnswer?: () => void;
}

export function useGameKeyboardShortcuts({
  togglePlay,
  handleRewind,
  toggleShowAnswer,
}: GameKeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Play/Pause: Shift + Space
      if (e.shiftKey && e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      }
      
      // Rewind 2s: Shift + Left Arrow
      if (e.shiftKey && !e.altKey && e.code === 'ArrowLeft') {
        e.preventDefault();
        handleRewind(2);
      }
      
      // Rewind 5s: Alt + Shift + Left Arrow
      if (e.shiftKey && e.altKey && e.code === 'ArrowLeft') {
        e.preventDefault();
        handleRewind(5);
      }

      // Show/Hide Answer: Ctrl + Shift + A
      if (e.ctrlKey && e.shiftKey && e.code === 'KeyA') {
        e.preventDefault();
        toggleShowAnswer?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, handleRewind, toggleShowAnswer]);
}
