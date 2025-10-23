import { useState } from 'react';

interface ScrollingBannerProps {
  text: string;
  className?: string;
}

export default function ScrollingBanner({ text, className = '' }: ScrollingBannerProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const phrases = text ? text.split(' • ') : [];
  const triplicatedPhrases = [...phrases, ...phrases, ...phrases];
  
  return (
    <div 
      className={`w-full overflow-hidden bg-foreground text-foreground transition-transform duration-700 ${className}`} 
      style={{ transform: isHovered ? 'rotate(0deg)' : 'rotate(-1.5deg)' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className="flex animate-scroll transition-all duration-700"
        style={{
          animationDuration: '12s',
          animationPlayState: isHovered ? 'paused' : 'running',
        }}
      >
        {triplicatedPhrases.map((phrase, index) => (
          <span
            key={index}
            className={`inline-block whitespace-nowrap px-8 py-6 text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-wider uppercase transition-all duration-300 ${
              isHovered ? 'text-white' : 'text-accent text-bright-shimmer'
            }`}
            style={{
              textShadow: '2px 2px 0px #000000, 3px 3px 0px #000000, 4px 4px 0px #000000'
            }}
          >
            {phrase} ●
          </span>
        ))}
      </div>
    </div>
  );
}
