import { useState, useRef, useEffect } from 'react';
import { TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent } from './ui/Tooltip';

interface Transcription {
  id: number;
  audioPath: string;
  text: string;
  title: string;
  language: string;
}

interface TranscriptionGameProps {
  transcriptions: Transcription[];
}

export function TranscriptionGame({ transcriptions }: TranscriptionGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const currentTranscription = transcriptions[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in textarea (except for specific combinations)
      if (document.activeElement === textareaRef.current && 
          !e.ctrlKey && !e.metaKey && !e.altKey) {
        return;
      }

      // Prevent default behavior for our shortcuts
      if (
        ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'Enter')) ||
        (e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) ||
        (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'a')) ||
        e.key === 'Escape'
      ) {
        e.preventDefault();
      }

      // Ctrl/Cmd + P - Play/Pause
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        handlePlay();
      }
      // Shift + Left Arrow - Rewind 5s
      else if (e.shiftKey && e.key === 'ArrowLeft') {
        handleRewind(5);
      }
      // Shift + Right Arrow - Forward 5s
      else if (e.shiftKey && e.key === 'ArrowRight') {
        handleForward(5);
      }
      // Alt + Left Arrow - Rewind 2s
      else if (e.altKey && e.key === 'ArrowLeft') {
        handleRewind(2);
      }
      // Alt + Right Arrow - Forward 2s
      else if (e.altKey && e.key === 'ArrowRight') {
        handleForward(2);
      }
      // Ctrl/Cmd + Enter - Check Answer
      else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        checkTranscription();
      }
      // Escape - Reset
      else if (e.key === 'Escape') {
        resetGame();
      }
      // Alt + A - Show/Hide Answer
      else if (e.altKey && e.key === 'a') {
        setShowAnswer(!showAnswer);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showAnswer]); // Add dependencies as needed

  const handlePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleRewind = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - seconds);
    }
  };

  const handleForward = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(
        audioRef.current.duration,
        audioRef.current.currentTime + seconds
      );
    }
  };

  const checkTranscription = () => {
    const isMatch = userInput.trim().toLowerCase() === currentTranscription.text.trim().toLowerCase();
    setIsCorrect(isMatch);
  };

  const handleNext = () => {
    if (currentIndex < transcriptions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      resetGame();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      resetGame();
    }
  };

  const resetGame = () => {
    setUserInput('');
    setIsCorrect(null);
    setShowAnswer(false);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <TooltipProvider>
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="text-2xl font-semibold text-center">
            {currentTranscription.title}
          </div>
          
          <audio
            ref={audioRef}
            src={currentTranscription.audioPath}
            onEnded={() => setIsPlaying(false)}
            className="hidden"
          />
          
          <div className="flex gap-2 flex-wrap justify-center">
            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={handlePlay}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                >
                  {isPlaying ? 'Pause' : 'Play Audio'}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Play/Pause (Ctrl/Cmd + P)</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleRewind(10)}
                  className="px-3 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  -10s
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Rewind 10 seconds</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleRewind(5)}
                  className="px-3 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  -5s
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Rewind 5 seconds (Shift + ←)</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleForward(5)}
                  className="px-3 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  +5s
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Forward 5 seconds (Shift + →)</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleRewind(2)}
                  className="px-3 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  -2s
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Rewind 2 seconds (Alt + ←)</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleForward(2)}
                  className="px-3 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  +2s
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Forward 2 seconds (Alt + →)</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  {showAnswer ? 'Hide Answer' : 'Show Answer'}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Show/Hide Answer (Alt + A)</p>
              </TooltipContent>
            </TooltipRoot>
          </div>

          {showAnswer && (
            <div className="w-full p-4 bg-muted rounded-md">
              <p className="text-sm">{currentTranscription.text}</p>
            </div>
          )}

          <div className="w-full">
            <textarea
              ref={textareaRef}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type what you hear..."
              className="w-full h-32 p-3 border rounded-md bg-background"
            />
          </div>

          <div className="flex gap-4">
            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={checkTranscription}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  Check Answer
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Check Answer (Ctrl/Cmd + Enter)</p>
              </TooltipContent>
            </TooltipRoot>

            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={resetGame}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  Reset
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Reset (Escape)</p>
              </TooltipContent>
            </TooltipRoot>
          </div>

          {isCorrect !== null && (
            <div
              className={`p-4 rounded-md ${
                isCorrect
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {isCorrect ? 'Correct! Well done!' : 'Not quite right. Try again!'}
            </div>
          )}

          <div className="flex gap-4 mt-4">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === transcriptions.length - 1}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
