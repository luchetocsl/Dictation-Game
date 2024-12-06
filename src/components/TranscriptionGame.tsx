import { useState, useRef, useEffect } from 'react';
import { TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent } from './ui/Tooltip';
import { Switch } from './ui/Switch';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  FastForward,
  Eye,
  EyeOff,
  Timer,
  ArrowLeft,
  ArrowRight,
  Check,
  RefreshCcw,
  Pause as PauseIcon
} from 'lucide-react';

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
  const [isPlaying, setIsPlaying] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(0.75);
  const [autoPause, setAutoPause] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const autoPauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const currentTranscription = transcriptions[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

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
        (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'a' || e.key === 's')) ||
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
        handleRewind(5);
      }
      // Alt + Left Arrow - Rewind 2s
      else if (e.altKey && e.key === 'ArrowLeft') {
        handleRewind(2);
      }
      // Alt + Right Arrow - Rewind 2s
      else if (e.altKey && e.key === 'ArrowRight') {
        handleRewind(2);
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
      // Alt + S - Toggle Slow Speed
      else if (e.altKey && e.key === 's') {
        toggleSpeed();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showAnswer, playbackRate]); // Add dependencies as needed

  useEffect(() => {
    if (isPlaying && autoPause) {
      // Clear any existing timeout
      if (autoPauseTimeoutRef.current) {
        clearTimeout(autoPauseTimeoutRef.current);
      }
      // Set new timeout for 2 seconds
      autoPauseTimeoutRef.current = setTimeout(() => {
        setIsPlaying(false);
        if (audioRef.current) {
          audioRef.current.pause();
        }
      }, 2000);
    } else if (!isPlaying && autoPauseTimeoutRef.current) {
      // Clear timeout when paused
      clearTimeout(autoPauseTimeoutRef.current);
    }

    return () => {
      if (autoPauseTimeoutRef.current) {
        clearTimeout(autoPauseTimeoutRef.current);
      }
    };
  }, [isPlaying, autoPause]);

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

  const toggleSpeed = () => {
    const newRate = playbackRate === 1 ? 0.75 : playbackRate === 0.75 ? 0.5 : 1;
    if (audioRef.current) {
      audioRef.current.playbackRate = newRate;
    }
    setPlaybackRate(newRate);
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
      <div className="max-w-2xl mx-auto p-6 space-y-8">
        <div className="flex flex-col items-center space-y-6">
          
          
          <audio
            ref={audioRef}
            src={currentTranscription.audioPath}
            onEnded={() => setIsPlaying(false)}
            className="hidden"
          />
          
          {/* Main playback controls */}
          <div className="flex items-center justify-center gap-4">
            <TooltipRoot>
              <TooltipTrigger asChild>
                <button
                  onClick={handlePlay}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary-foreground hover:text-primary transition-colors"
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Play/Pause (Ctrl/Cmd + P)</p>
              </TooltipContent>
            </TooltipRoot>

            <div className="flex items-center gap-2">
              <Switch
                checked={autoPause}
                onCheckedChange={setAutoPause}
                className="data-[state=checked]:bg-primary"
              />
              <div className="flex items-center gap-1 text-sm text-secondary-foreground">
                <PauseIcon size={14} />
                <span>Auto-pause</span>
              </div>
            </div>
          </div>

          <div className="text-2xl font-semibold text-center">
            {currentTranscription.title}
          </div>

          {/* Time controls */}
          <div className="w-full max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Left side controls */}
              <div className="flex gap-2">
                <TooltipRoot>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => handleRewind(5)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary-foreground rounded-md hover:bg-secondary-foreground/10 transition-colors"
                    >
                      <RotateCcw size={18} />
                      <span>5s</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Rewind 5 seconds (Shift + ←)</p>
                  </TooltipContent>
                </TooltipRoot>

                <TooltipRoot>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => handleRewind(2)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary-foreground rounded-md hover:bg-secondary-foreground/10 transition-colors"
                    >
                      <RotateCcw size={18} />
                      <span>2s</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Rewind 2 seconds (Alt + ←)</p>
                  </TooltipContent>
                </TooltipRoot>
              </div>

              {/* Right side controls */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-secondary-foreground">Playback Speed:</span>
                <div 
                  onClick={toggleSpeed}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary-foreground rounded-md hover:bg-secondary-foreground/10 transition-colors cursor-pointer"
                >
                  <Timer size={18} />
                  <span>{playbackRate === 1 ? '1x' : playbackRate === 0.75 ? '0.75x' : '0.5x'}</span>
                </div>
              </div>
            </div>
          </div>

        

          {/* Transcription area */}
          <div className="w-full space-y-4">
            <textarea
              ref={textareaRef}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type what you hear..."
              className="w-full h-32 p-3 border rounded-md bg-background"
            />

            <div className="flex justify-between items-center gap-4">
              <div className="flex gap-2">
                <TooltipRoot>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => setShowAnswer(!showAnswer)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary-foreground hover:text-secondary transition-colors"
                    >
                      {showAnswer ? <EyeOff size={18} /> : <Eye size={18} />}
                      <span>{showAnswer ? 'Hide Answer' : 'Show Answer'}</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Show/Hide Answer (Alt + A)</p>
                  </TooltipContent>
                </TooltipRoot>

                <TooltipRoot>
                  <TooltipTrigger asChild>
                    <button
                      onClick={resetGame}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary-foreground hover:text-secondary transition-colors"
                    >
                      <RefreshCcw size={18} />
                      <span>Reset</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Reset (Escape)</p>
                  </TooltipContent>
                </TooltipRoot>
              </div>

              <div className="flex gap-2">
                <TooltipRoot>
                  <TooltipTrigger asChild>
                    <button
                      onClick={checkTranscription}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary-foreground hover:text-secondary transition-colors"
                    >
                      <Check size={18} />
                      <span>Check Answer</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Check Answer (Ctrl/Cmd + Enter)</p>
                  </TooltipContent>
                </TooltipRoot>

                <button
                  onClick={handleNext}
                  disabled={currentIndex === transcriptions.length - 1}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary-foreground hover:text-secondary transition-colors disabled:opacity-50 disabled:hover:bg-secondary disabled:hover:text-secondary-foreground"
                >
                  <span>Next</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {showAnswer && (
            <div className="w-full p-4 bg-muted rounded-md">
              <p className="text-sm">{currentTranscription.text}</p>
            </div>
          )}

          {isCorrect !== null && (
            <div
              className={`p-4 rounded-md w-full ${
                isCorrect
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {isCorrect ? 'Correct! Well done!' : 'Not quite right. Try again!'}
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
