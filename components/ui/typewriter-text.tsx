'use client';

import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  cursor?: boolean;
  delayAfterComplete?: number;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({ 
  text, 
  speed = 55, 
  cursor = true, 
  delayAfterComplete = 800 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (isComplete) return;

    const timeout = setTimeout(() => {
      if (displayedText.length < text.length) {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      } else {
        setIsComplete(true);
        if (delayAfterComplete > 0) {
          setTimeout(() => {
            setShowCursor(false);
          }, delayAfterComplete);
        }
      }
    }, 1000 / speed);

    return () => clearTimeout(timeout);
  }, [displayedText, text, speed, isComplete, delayAfterComplete]);

  return (
    <span className="relative">
      <span>{displayedText}</span>
      {cursor && showCursor && (
        <span className="inline-block w-0.5 h-5 bg-orange-500 ml-1 animate-pulse shadow-lg shadow-orange-500/50"></span>
      )}
    </span>
  );
};

export default TypewriterText;
