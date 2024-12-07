import { Play, Pause } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';
import { SoundReactiveSphere } from './SoundReactiveSphere';

interface PlaybackButtonProps {
  isPlaying: boolean;
  onClick: () => void;
  audioElement?: HTMLAudioElement | null;
}

export const PlaybackButton = ({ isPlaying, onClick, audioElement }: PlaybackButtonProps) => {
  return (
    <div className="flex justify-center w-full my-8">
      <TooltipRoot>
        <TooltipTrigger asChild>
          <button
            onClick={onClick}
            className="relative flex items-center justify-center"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <div className="absolute">
              <SoundReactiveSphere isPlaying={isPlaying} audioElement={audioElement} />
            </div>
            {isPlaying ? (
              <Pause className="w-16 h-16 z-10 text-white" />
            ) : (
              <Play className="w-16 h-16 ml-2 z-10 text-white" />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Play/Pause (Shift + Space)</p>
        </TooltipContent>
      </TooltipRoot>
    </div>
  );
};
