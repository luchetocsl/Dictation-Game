import { Play, Pause } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';
import { SoundReactiveSphere } from './SoundReactiveSphere';
import { useState, useEffect, useRef } from 'react';

interface PlaybackButtonProps {
  isPlaying: boolean;
  onClick: () => void;
  audioElement: HTMLAudioElement | null;
}

export const PlaybackButton = ({ isPlaying, onClick, audioElement }: PlaybackButtonProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(audioElement);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!audioRef.current) return;
    
    const updateProgress = () => {
      if (audioRef.current) {
        const currentProgress = audioRef.current.currentTime / audioRef.current.duration;
        setProgress(isNaN(currentProgress) ? 0 : currentProgress);
      }
    };

    audioRef.current.addEventListener('timeupdate', updateProgress);
    return () => audioRef.current?.removeEventListener('timeupdate', updateProgress);
  }, [audioRef.current]);

  return (
    <div className="flex flex-col items-center gap-6 w-full my-8">
      <TooltipRoot>
        <TooltipTrigger asChild>
          <button
            onClick={onClick}
            className="relative w-[240px] h-[240px] group"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {/* Sphere */}
            <div className="absolute inset-0">
              <SoundReactiveSphere 
                isPlaying={isPlaying} 
                audioElement={audioRef.current}
                progress={progress}
              />
            </div>

            {/* Play/Pause Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              {isPlaying ? (
                <Pause className="w-16 h-16 z-10 text-white" />
              ) : (
                <Play className="w-16 h-16 ml-2 z-10 text-white" />
              )}
            </div>
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{isPlaying ? 'Pause' : 'Play'}</p>
        </TooltipContent>
      </TooltipRoot>
    </div>
  );
};
