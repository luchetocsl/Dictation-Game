import { useState, useEffect } from 'react';

export function useTextValidation(text: string, correctText: string | undefined) {
  const [styledText, setStyledText] = useState('');

  useEffect(() => {
    if (!correctText) {
      setStyledText(text);
      return;
    }

    const chars = text.split('').map((char, i) => {
      const isCorrect = char === correctText[i];
      return isCorrect ? char : `\u001b[31m${char}\u001b[0m`;  // ANSI escape codes for red text
    });

    setStyledText(chars.join(''));
  }, [text, correctText]);

  return styledText;
}
