import { Play, Pause } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';
import { cn } from '../../lib/utils';

interface PlaybackButtonProps {
  isPlaying: boolean;
  onClick: () => void;
}

export const PlaybackButton = ({ isPlaying, onClick }: PlaybackButtonProps) => {
  return (
    <div className="flex justify-center w-full my-8">
      <TooltipRoot>
        <TooltipTrigger asChild>
          <button
            onClick={onClick}
            className={cn(
              "relative w-24 h-24 rounded-full bg-primary text-primary-foreground",
              "hover:bg-primary/90 transition-colors flex items-center justify-center",
              "before:absolute before:inset-0 before:rounded-full before:animate-wobble",
              "before:border-4 before:border-primary/30",
              isPlaying && "before:animate-wobble-active"
            )}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-12 h-12" />
            ) : (
              <Play className="w-12 h-12 ml-2" />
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
