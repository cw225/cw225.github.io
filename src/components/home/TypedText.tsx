import { useState, useEffect } from 'react';

interface TypedTextProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function TypedText({ text, speed = 50, className = '' }: TypedTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          setIndex(index + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (index > 0) {
          setDisplayText(text.slice(0, index - 1));
          setIndex(index - 1);
        } else {
          setIsDeleting(false);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [text, speed, isDeleting, index]);

  return (
    <span className={className}>
      {displayText}
      <span className="inline-block w-0.5 h-6 bg-cyber-cyan ml-1 animate-blink" />
    </span>
  );
}
