import React from 'react';
import { TooltipProvider } from './ui/Tooltip';

import { PlaybackButton } from './game/PlaybackButton';
import { TimeControls } from './game/TimeControls';
import { SpeedControl } from './game/SpeedControl';
import { ActionButtons } from './game/ActionButtons';
import { TranscriptionArea } from './game/TranscriptionArea';
import { AutoPauseControl } from './game/AutoPauseControl';
import { ProgressBar } from './game/ProgressBar';
import type { Transcription } from '../hooks/useTranscriptionGame';
import { useTranscriptionGame } from '../hooks/useTranscriptionGame';
import { useGameKeyboardShortcuts } from '../hooks/useGameKeyboardShortcuts';

interface TranscriptionGameProps {
  transcriptions: Transcription[];
}

export function TranscriptionGame({ transcriptions }: TranscriptionGameProps) {
  const {
    currentTranscription,
    isPlaying,
    playbackRate,
    userInput,
    showAnswer,
    autoPause,
    audioRef,
    currentIndex,
    totalItems,
    progress,
    duration,
    currentTime,
    setUserInput,
    setAutoPause,
    togglePlay,
    handleRewind,
    toggleSpeed,
    handleReset,
    handleCheck,
    toggleShowAnswer,
    handleNext,
    handlePrevious,
  } = useTranscriptionGame(transcriptions);

  useGameKeyboardShortcuts({
    togglePlay,
    handleRewind,
    toggleShowAnswer,
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Prevent the textarea from capturing our keyboard shortcuts
    if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'Enter')) {
      e.preventDefault();
    }
  };

  return (
    <TooltipProvider>
      <div className="max-w-2xl mx-auto pt-2 pb-6 px-6 space-y-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Audio element */}
          <audio
            ref={audioRef}
            src={currentTranscription.audioPath}
            onEnded={() => setIsPlaying(false)}
          />
          
          {/* Main controls */}
          <div className="flex flex-col items-center gap-4">
            <PlaybackButton isPlaying={isPlaying} onClick={togglePlay} />
            <AutoPauseControl checked={autoPause} onCheckedChange={setAutoPause} />
          </div>

          {/* Title */}
          <div className="text-2xl font-semibold text-center">
            {currentTranscription.title}
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-xl mx-auto">
            <ProgressBar 
              progress={progress} 
              duration={duration} 
              currentTime={currentTime} 
            />
          </div>

          {/* Time and speed controls */}
          <div className="w-full flex justify-center">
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
            onCheck={handleCheck}
            onReset={handleReset}
            onShowAnswer={toggleShowAnswer}
            onPrevious={handlePrevious}
            onNext={handleNext}
            showAnswer={showAnswer}
            currentIndex={currentIndex}
            totalItems={totalItems}
          />
        </div>
      </div>
    </TooltipProvider>
  );
}
