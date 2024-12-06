import React, { useRef, useState, useEffect } from 'react';
import { TooltipProvider } from './ui/Tooltip';

import { PlaybackButton } from './game/PlaybackButton';
import { TimeControls } from './game/TimeControls';
import { SpeedControl } from './game/SpeedControl';
import { ActionButtons } from './game/ActionButtons';
import { TranscriptionArea } from './game/TranscriptionArea';
import { AutoPauseControl } from './game/AutoPauseControl';

interface Transcription {
  id: number;
  title: string;
  audioPath: string;
  text: string;
}

interface TranscriptionGameProps {
  transcriptions: Transcription[];
}

export function TranscriptionGame({ transcriptions }: TranscriptionGameProps) {
  // State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(0.75);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [autoPause, setAutoPause] = useState(true);
  
  // Refs
  const audioRef = useRef<HTMLAudioElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Current transcription
  const currentTranscription = transcriptions[currentIndex];

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default for all our keyboard shortcuts
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
      }

      // Ctrl/Cmd + P - Play/Pause
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        togglePlay();
      }
      // Shift + Left Arrow - Rewind 5s
      else if (e.shiftKey && e.key === 'ArrowLeft') {
        handleRewind(5);
      }
      // Alt + Left Arrow - Rewind 2s
      else if (e.altKey && e.key === 'ArrowLeft') {
        handleRewind(2);
      }
      // Escape - Reset
      else if (e.key === 'Escape') {
        handleReset();
      }
      // Ctrl/Cmd + Enter - Check Answer
      else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        handleCheck();
      }
      // Alt + A - Show/Hide Answer
      else if (e.altKey && e.key === 'a') {
        toggleShowAnswer();
      }
      // Alt + S - Toggle Speed
      else if (e.altKey && e.key === 's') {
        toggleSpeed();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-pause effect
  useEffect(() => {
    if (isPlaying && autoPause) {
      const timeout = setTimeout(() => {
        if (audioRef.current && !audioRef.current.paused) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [isPlaying, autoPause]);

  // Handlers
  const togglePlay = () => {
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

  const toggleSpeed = () => {
    const speeds = [1, 0.75, 0.5];
    const currentIndex = speeds.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % speeds.length;
    const newSpeed = speeds[nextIndex];
    
    setPlaybackRate(newSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed;
    }
  };

  const handleReset = () => {
    setUserInput('');
    setShowAnswer(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleCheck = () => {
    // Add your answer checking logic here
    const userAnswer = userInput.trim().toLowerCase();
    const correctAnswer = currentTranscription.text.trim().toLowerCase();
    console.log('Checking answer:', userAnswer === correctAnswer);
  };

  const toggleShowAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Prevent the textarea from capturing our keyboard shortcuts
    if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'Enter')) {
      e.preventDefault();
    }
  };

  return (
    <TooltipProvider>
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <div className="flex flex-col items-center space-y-6">
          {/* Audio element */}
          <audio
            ref={audioRef}
            src={currentTranscription.audioPath}
            onEnded={() => setIsPlaying(false)}
          />
          
          {/* Main controls */}
          <div className="flex items-center gap-4">
            <PlaybackButton isPlaying={isPlaying} onClick={togglePlay} />
            <AutoPauseControl checked={autoPause} onCheckedChange={setAutoPause} />
          </div>

          {/* Title */}
          <div className="text-2xl font-semibold text-center">
            {currentTranscription.title}
          </div>

          {/* Time and speed controls */}
          <div className="w-full">
            <div className="flex items-center justify-between">
              <TimeControls onRewind={handleRewind} />
              <SpeedControl speed={playbackRate} onToggle={toggleSpeed} />
            </div>
          </div>

          {/* Transcription area */}
          <TranscriptionArea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            showAnswer={showAnswer}
            answerText={currentTranscription.text}
          />

          {/* Action buttons */}
          <ActionButtons
            onShowAnswer={toggleShowAnswer}
            onReset={handleReset}
            onCheck={handleCheck}
            currentIndex={currentIndex}
            totalItems={transcriptions.length}
          />
        </div>
      </div>
    </TooltipProvider>
  );
}
