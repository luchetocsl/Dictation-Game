import { Eye, RotateCcw, Check } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';

interface ActionButtonsProps {
  onShowAnswer: () => void;
  onReset: () => void;
  onCheck: () => void;
  currentIndex: number;
  totalItems: number;
}

export const ActionButtons = ({ 
  onShowAnswer, 
  onReset, 
  onCheck,
  currentIndex,
  totalItems
}: ActionButtonsProps) => (
  <div className="flex justify-between items-center gap-4">
    <div className="flex gap-4">
      <TooltipRoot>
        <TooltipTrigger asChild>
          <button
            onClick={onShowAnswer}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
          >
            <Eye size={18} />
            <span>Show Answer</span>
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Show/Hide Answer (Alt + A)</p>
        </TooltipContent>
      </TooltipRoot>

      <TooltipRoot>
        <TooltipTrigger asChild>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
          >
            <RotateCcw size={18} />
            <span>Reset</span>
          </button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Reset (Escape)</p>
        </TooltipContent>
      </TooltipRoot>
    </div>

    <TooltipRoot>
      <TooltipTrigger asChild>
        <button
          onClick={onCheck}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          <Check size={18} />
          <span>Check Answer</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Check Answer (Ctrl + Enter)</p>
      </TooltipContent>
    </TooltipRoot>
  </div>
);
