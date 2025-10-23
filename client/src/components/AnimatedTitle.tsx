import { useState } from 'react';

interface AnimatedTitleProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'div' | 'span';
}

export default function AnimatedTitle({ text, className = '', style, as = 'h1' }: AnimatedTitleProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Split text into individual characters, preserving spaces
  const characters = text.split('');
  
  const Component = as;

  return (
    <Component className={`whitespace-nowrap ${className}`} style={style} data-testid="text-animated-title">
      {characters.map((char, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-200 ease-out"
          style={{
            transform: hoveredIndex === index ? 'scale(1.15) translateY(-5px)' : 'scale(1)',
            color: hoveredIndex === index ? '#FFD700' : 'inherit',
            textShadow: hoveredIndex === index 
              ? '3px 3px 0px #000000, 4px 4px 0px #000000, 5px 5px 0px #000000'
              : style?.textShadow,
          }}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          data-hoverable
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </Component>
  );
}
