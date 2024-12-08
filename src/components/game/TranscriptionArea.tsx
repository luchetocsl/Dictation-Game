import React from 'react';
import { cn } from '../../lib/utils';

interface TranscriptionAreaProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  showAnswer: boolean;
  answerText: string;
}

export const TranscriptionArea = ({
  value,
  onChange,
  onKeyDown,
  showAnswer,
  answerText,
}: TranscriptionAreaProps) => {
  const hasError = value && value !== answerText.slice(0, value.length);

  return (
    <div className="w-full space-y-4">
      <div className="relative w-full h-48">
        <textarea
          className={cn(
            "absolute inset-0 w-full h-48 p-4 resize-none",
            "rounded-lg border",
            "focus:outline-none",
            "placeholder:text-muted-foreground",
            hasError ? "border-destructive" : "border-input"
          )}
          placeholder="Press Play and type what you hear..."
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          spellCheck={false}
        />
      </div>

      {showAnswer && answerText && (
        <div className="p-4 rounded-lg bg-muted">
          <p className="text-sm text-muted-foreground">Answer:</p>
          <p className="mt-1 font-medium">{answerText}</p>
        </div>
      )}
    </div>
  );
};
