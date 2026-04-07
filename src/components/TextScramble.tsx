import { useEffect, useState, useCallback } from 'react';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

interface TextScrambleProps {
  text: string;
  autostart?: boolean;
  duration?: number;
  className?: string;
}

export default function TextScramble({ text, autostart = true, duration = 1000, className }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const scramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) =>
        prev
          .split('')
          .map((char, index) => {
            if (index < iteration) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setIsScrambling(false);
      }

      iteration += 1 / 3;
    }, duration / (text.length * 3));

    return () => clearInterval(interval);
  }, [text, duration, isScrambling]);

  useEffect(() => {
    if (autostart) {
      scramble();
    }
  }, [autostart, scramble]);

  return (
    <span 
      className={className} 
      onMouseEnter={scramble}
    >
      {displayText}
    </span>
  );
}
