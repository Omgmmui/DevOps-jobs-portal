import React, { useState, useEffect } from 'react';

const TypingAnimation = ({
  texts = [],
  speed = 50,
  delayBetweenTexts = 2000,
  onComplete = null,
  className = '',
  cursorClassName = '',
}) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Typing effect
  useEffect(() => {
    if (texts.length === 0) return;

    const currentText = texts[textIndex];

    if (charIndex < currentText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + currentText[charIndex]);
        setCharIndex(prev => prev + 1);
      }, speed + Math.random() * 30);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setTextIndex(prev => (prev + 1) % texts.length);
        setCharIndex(0);
        setDisplayText('');
        onComplete && onComplete();
      }, delayBetweenTexts);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, textIndex, texts, speed, delayBetweenTexts, onComplete]);

  return (
    <div className={className}>
      <span>{displayText}</span>
      {showCursor && <span className={`typing-cursor ${cursorClassName}`} />}
    </div>
  );
};

export default TypingAnimation;
