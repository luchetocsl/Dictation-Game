import { Eye, RotateCcw, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { TooltipRoot, TooltipTrigger, TooltipContent } from '../ui/Tooltip';
import { useState } from 'react';

interface ActionButtonsProps {
  onShowAnswer: () => void;
  onReset: () => void;
  onCheck: () => boolean;
  onPrevious: () => void;
  onNext: () => void;
  showAnswer: boolean;
  currentIndex: number;
  totalItems: number;
}

export const ActionButtons = ({ 
  onShowAnswer, 
  onReset, 
  onCheck,
  onPrevious,
  onNext,
  showAnswer,
  currentIndex,
  totalItems
}: ActionButtonsProps) => {
  const [checkResult, setCheckResult] = useState<boolean | null>(null);

  const handleCheck = () => {
    const result = onCheck();
    setCheckResult(result);
    
    // Reset the check result after 2 seconds
    setTimeout(() => {
      setCheckResult(null);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="mb-4 flex items-center gap-2">
        {/* No translation toggle in the original code */}
      </div>

      <div className="flex justify-between items-center w-full">
        <div className="flex gap-4">
          <TooltipRoot>
            <TooltipTrigger asChild>
              <button
                onClick={onShowAnswer}
                className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
              >
                <Eye size={18} />
                <span>{showAnswer ? 'Hide' : 'Show'} Answer</span>
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Show/Hide Answer (Ctrl + Shift + A)</p>
            </TooltipContent>
          </TooltipRoot>

          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
          >
            <RotateCcw size={18} />
            <span>Reset</span>
          </button>

          <button
            onClick={handleCheck}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              checkResult === null
                ? 'bg-primary text-primary-foreground hover:bg-primary/80'
                : checkResult
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            <Check size={18} />
            <span>
              {checkResult === null
                ? 'Check'
                : checkResult
                ? 'Correct!'
                : 'Try Again'}
            </span>
          </button>
        </div>

        <div className="flex gap-2 items-center">
          <button
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className="p-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm">
            {currentIndex + 1} / {totalItems}
          </span>
          <button
            onClick={onNext}
            disabled={currentIndex === totalItems - 1}
            className="p-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
