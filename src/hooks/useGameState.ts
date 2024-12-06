import { useState } from 'react';

interface Transcription {
  id: number;
  title: string;
  audioPath: string;
  text: string;
}

interface UseGameStateProps {
  transcriptions: Transcription[];
  onReset?: () => void;
}

export function useGameState({ transcriptions, onReset }: UseGameStateProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);

  const currentTranscription = transcriptions[currentIndex];

  const handleNext = () => {
    if (currentIndex < transcriptions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      handleReset();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      handleReset();
    }
  };

  const handleReset = () => {
    setUserInput('');
    setShowAnswer(false);
    onReset?.();
  };

  const handleCheck = () => {
    const userAnswer = userInput.trim().toLowerCase();
    const correctAnswer = currentTranscription.text.trim().toLowerCase();
    console.log('Checking answer:', userAnswer === correctAnswer);
  };

  const toggleShowAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  return {
    currentTranscription,
    currentIndex,
    userInput,
    showAnswer,
    setUserInput,
    handleNext,
    handlePrevious,
    handleReset,
    handleCheck,
    toggleShowAnswer
  };
}
