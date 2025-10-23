import { useState, useEffect, useRef } from 'react';
import CarouselCard from './CarouselCard';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface CarouselItem {
  image: string;
  number: string;
  title: string;
  subtitle: string;
  chinese: string;
}

interface AutoScrollCarouselProps {
  items: CarouselItem[];
}

export default function AutoScrollCarousel({ items }: AutoScrollCarouselProps) {
  const cardWidth = 320;
  const gap = 32;
  const cardPlusGap = cardWidth + gap;
  const totalWidth = items.length * cardPlusGap;
  const initialOffset = -totalWidth;
  
  const [offset, setOffset] = useState(initialOffset);
  const [isPaused, setIsPaused] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.2);
  const animationRef = useRef<number>();

  const tripleItems = [...items, ...items, ...items, ...items, ...items];

  useEffect(() => {
    if (isPaused) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = undefined;
      }
      return;
    }

    let lastTime = performance.now();
    const scrollSpeed = 0.3;

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      setOffset((prevOffset) => {
        let newOffset = prevOffset + (scrollSpeed * deltaTime) / 16;
        
        while (newOffset >= 0) {
          newOffset -= totalWidth;
        }
        
        return newOffset;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused, totalWidth]);

  return (
    <div 
      ref={ref}
      className={`relative overflow-hidden py-12 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-testid="carousel-container"
    >
      <div className="max-w-7xl mx-auto px-6 overflow-hidden">
        <div
          className="flex gap-8"
          style={{
            transform: `translateX(${offset}px)`,
            filter: !isPaused ? 'blur(0.5px)' : 'none',
            transition: isPaused ? 'filter 0.3s ease' : 'none',
            willChange: 'transform',
          }}
        >
          {tripleItems.map((item, index) => (
            <CarouselCard key={index} {...item} />
          ))}
        </div>
      </div>
      
      {/* Carousel Indicators */}
      <div className="flex justify-center gap-3 mt-10">
        {items.map((_, index) => {
          const currentIndex = Math.abs(Math.floor((offset - initialOffset) / cardPlusGap)) % items.length;
          const isActive = index === currentIndex;
          
          return (
            <button
              key={index}
              onClick={() => {
                setIsPaused(true);
                setOffset(initialOffset + (index * cardPlusGap));
                setTimeout(() => setIsPaused(false), 2000);
              }}
              className={`rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-accent w-10 h-3'
                  : 'bg-accent/30 hover:bg-accent/50 w-3 h-3'
              }`}
              data-testid={`carousel-indicator-${index}`}
            />
          );
        })}
      </div>
    </div>
  );
}
