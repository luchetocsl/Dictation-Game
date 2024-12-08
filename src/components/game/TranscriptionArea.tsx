import React, { useRef } from 'react';
import { cn } from '../../lib/utils';

interface TranscriptionAreaProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  showAnswer?: boolean;
  answerText?: string;
}

export const TranscriptionArea = ({
  value,
  onChange,
  onKeyDown,
  showAnswer,
  answerText
}: TranscriptionAreaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Color incorrect characters
  const getColoredText = () => {
    if (!answerText || !value) return '';
    return value.split('').map((char, i) => {
      const isCorrect = char === answerText[i];
      return isCorrect ? char : `<span class="text-destructive font-medium">${char}</span>`;
    }).join('');
  };

  return (
    <div className="w-full space-y-4">
      <div className="relative w-full h-32">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={onChange}
          placeholder="Type what you hear..."
          className={cn(
            "w-full h-full p-4 rounded-lg border border-input",
            "bg-background text-transparent caret-foreground resize-none",
            "focus:outline-none focus:ring-2 focus:ring-primary",
            "font-medium text-base leading-relaxed tracking-wide",
            "placeholder:text-muted-foreground placeholder:opacity-100"
          )}
          onKeyDown={onKeyDown}
          spellCheck={false}
        />

        <div
          className={cn(
            "absolute inset-0 p-4 pointer-events-none",
            "font-medium text-base leading-relaxed tracking-wide",
            "whitespace-pre-wrap break-words"
          )}
          dangerouslySetInnerHTML={{ 
            __html: value ? getColoredText() : '<span class="text-muted-foreground">Type what you hear...</span>'
          }}
        />
      </div>

      {showAnswer && answerText && (
        <div className="p-4 rounded-lg bg-secondary/10">
          <p className="text-sm text-secondary-foreground">{answerText}</p>
        </div>
      )}
    </div>
  );
};
