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

  const currentTranscription = transcriptions[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === 'ArrowLeft') {
        handleRewind(5);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
          
          <div className="flex gap-2">
            <button
              onClick={handlePlay}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              {isPlaying ? 'Pause' : 'Play Audio'}
            </button>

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
                  onClick={() => handleRewind(2)}
                  className="px-3 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                >
                  -2s
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Rewind 2 seconds</p>
              </TooltipContent>
            </TooltipRoot>

            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
            >
              {showAnswer ? 'Hide Answer' : 'Show Answer'}
            </button>
          </div>

          {showAnswer && (
            <div className="w-full p-4 bg-muted rounded-md">
              <p className="text-sm">{currentTranscription.text}</p>
            </div>
          )}

          <div className="w-full">
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type what you hear..."
              className="w-full h-32 p-3 border rounded-md bg-background"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={checkTranscription}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
            >
              Check Answer
            </button>

            <button
              onClick={resetGame}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
            >
              Reset
            </button>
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
