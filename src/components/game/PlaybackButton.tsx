import { Play, Pause } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';

interface PlaybackButtonProps {
  isPlaying: boolean;
  onClick: () => void;
}

export const PlaybackButton = ({ isPlaying, onClick }: PlaybackButtonProps) => (
  <TooltipRoot>
    <TooltipTrigger asChild>
      <button
        onClick={onClick}
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Play/Pause (Shift + Space)</p>
    </TooltipContent>
  </TooltipRoot>
);
