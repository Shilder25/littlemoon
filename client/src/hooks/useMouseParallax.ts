import { useEffect, useState } from 'react';

interface ParallaxPosition {
  x: number;
  y: number;
}

export function useMouseParallax(strength: number = 20) {
  const [position, setPosition] = useState<ParallaxPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const moveX = ((e.clientX - centerX) / centerX) * strength;
      const moveY = ((e.clientY - centerY) / centerY) * strength;
      
      setPosition({ x: moveX, y: moveY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [strength]);

  return position;
}
