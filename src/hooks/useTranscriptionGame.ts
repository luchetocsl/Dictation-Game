import { useState, useRef, useEffect } from 'react';

export type Transcription = {
  id: number;
  title: string;
  audioPath: string;
  text: string;
}

export function useTranscriptionGame(transcriptions: Transcription[]) {
  // Get random initial index
  const getRandomIndex = () => Math.floor(Math.random() * transcriptions.length);
  
  // State
  const [currentIndex, setCurrentIndex] = useState(getRandomIndex());
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(0.75);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [autoPause, setAutoPause] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  // Refs
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Current transcription
  const currentTranscription = transcriptions[currentIndex];

  // Initialize audio playback rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Update audio when transcription changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      setDuration(0);
    }
  }, [currentTranscription]);

  // Track audio progress
  useEffect(() => {
    if (!audioRef.current) return;

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      const progress = (audio.currentTime / audio.duration) * 100;
      setProgress(progress);
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  // Auto-pause effect
  useEffect(() => {
    if (!isPlaying || !autoPause) return;

    const timeout = setTimeout(() => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }, 2000);

    return () => clearTimeout(timeout);
  }, [isPlaying, autoPause]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Reset to beginning if ended
      if (audioRef.current.ended) {
        audioRef.current.currentTime = 0;
      }
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.error("Error playing audio:", error);
          setIsPlaying(false);
        });
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleRewind = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - seconds);
  };

  const toggleSpeed = () => {
    const speeds = [1, 0.75, 0.5];
    const currentSpeedIndex = speeds.indexOf(playbackRate);
    const nextIndex = (currentSpeedIndex + 1) % speeds.length;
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
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleCheck = () => {
    const userAnswer = userInput.trim().toLowerCase();
    const correctAnswer = currentTranscription.text.trim().toLowerCase();
    const isCorrect = userAnswer === correctAnswer;
    console.log('Answer check:', isCorrect);
    return isCorrect;
  };

  const toggleShowAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  const handleNext = () => {
    // Get a random index different from the current one
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * transcriptions.length);
    } while (nextIndex === currentIndex);
    
    setCurrentIndex(nextIndex);
    handleReset();
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      handleReset();
    }
  };

  return {
    // State
    currentTranscription,
    isPlaying,
    playbackRate,
    userInput,
    showAnswer,
    autoPause,
    audioRef,
    currentIndex,
    totalItems: transcriptions.length,
    progress,
    duration,
    currentTime,
    
    // Setters
    setUserInput,
    setAutoPause,
    
    // Actions
    togglePlay,
    handleRewind,
    toggleSpeed,
    handleReset,
    handleCheck,
    toggleShowAnswer,
    handleNext,
    handlePrevious,
  };
}
