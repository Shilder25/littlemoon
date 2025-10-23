import { useEffect, useRef, useState } from 'react';

interface AnimatedWordProps {
  word: string;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function AnimatedWord({ word, delay = 0, className = '', style }: AnimatedWordProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  return (
    <span
      ref={ref}
      className={`inline-block transition-all duration-700 ${className} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={style}
    >
      {word}
    </span>
  );
}
