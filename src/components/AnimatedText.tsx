import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "", style }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  let charCount = 0;
  const totalChars = text.length;

  return (
    <p ref={containerRef} className={`${className} flex flex-wrap justify-center`} style={style}>
      {words.map((word, wordIdx) => {
        const chars = word.split('');
        return (
          <span key={wordIdx} className="whitespace-nowrap inline-flex">
            {chars.map((char, charIdx) => {
              const globalIndex = charCount;
              charCount++;

              const start = (globalIndex / totalChars) * 0.8;
              const end = Math.min(1, start + 0.15);
              const opacity = useTransform(scrollYProgress, [0, start, end, 1], [0.2, 0.2, 1, 1]);

              return (
                <span key={charIdx} className="relative inline-block">
                  <span className="opacity-0 select-none pointer-events-none">{char}</span>
                  <motion.span
                    style={{ opacity }}
                    className="absolute left-0 top-0 select-none"
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
            {wordIdx < words.length - 1 && (() => {
              const globalIndex = charCount;
              charCount++;
              const start = (globalIndex / totalChars) * 0.8;
              const end = Math.min(1, start + 0.15);
              const opacity = useTransform(scrollYProgress, [0, start, end, 1], [0.2, 0.2, 1, 1]);
              
              return (
                <span className="relative inline-block w-[0.25em]">
                  <span className="opacity-0 select-none pointer-events-none">&nbsp;</span>
                  <motion.span
                    style={{ opacity }}
                    className="absolute left-0 top-0 select-none"
                  >
                    &nbsp;
                  </motion.span>
                </span>
              );
            })()}
          </span>
        );
      })}
    </p>
  );
};
