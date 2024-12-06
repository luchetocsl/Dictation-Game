import { RotateCcw } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';

interface TimeControlsProps {
  onRewind: (seconds: number) => void;
}

export const TimeControls = ({ onRewind }: TimeControlsProps) => (
  <div className="flex gap-2">
    <TooltipRoot>
      <TooltipTrigger asChild>
        <button
          onClick={() => onRewind(2)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
        >
          <RotateCcw size={18} />
          <span>2s</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Rewind 2s (Shift + ←)</p>
      </TooltipContent>
    </TooltipRoot>

    <TooltipRoot>
      <TooltipTrigger asChild>
        <button
          onClick={() => onRewind(5)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
        >
          <RotateCcw size={18} />
          <span>5s</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Rewind 5s (Alt + Shift + ←)</p>
      </TooltipContent>
    </TooltipRoot>
  </div>
);
