import React, { useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  speed?: number; // ms per character
  pause?: number; // ms before restarting
  className?: string;
}

const TypingText: React.FC<TypingTextProps> = ({
  text,
  speed = 120,
  pause = 1200,
  className = "",
}) => {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (index < text.length) {
      timeout = setTimeout(() => {
        setDisplayed((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);
    } else {
      timeout = setTimeout(() => {
        setDisplayed("");
        setIndex(0);
      }, pause);
    }
    return () => clearTimeout(timeout);
  }, [index, text, speed, pause]);

  return (
    <span className={className}>
      {displayed}
      <span className="typing-cursor">|</span>
    </span>
  );
};

export default TypingText;
