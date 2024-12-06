import React from 'react';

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
}: TranscriptionAreaProps) => (
  <div className="w-full space-y-4">
    <textarea
      value={value}
      onChange={onChange}
      placeholder="Type what you hear..."
      className="w-full h-32 p-4 rounded-lg border border-input bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
      onKeyDown={onKeyDown}
    />

    {showAnswer && answerText && (
      <div className="p-4 rounded-lg bg-secondary/10">
        <p className="text-sm text-secondary-foreground">{answerText}</p>
      </div>
    )}
  </div>
);
