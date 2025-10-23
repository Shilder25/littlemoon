import { useMouseParallax } from '@/hooks/useMouseParallax';

interface FloatingStickerProps {
  src: string;
  alt: string;
  className?: string;
  size?: number;
  animation?: 'float' | 'floatSlow' | 'spin360' | 'wiggle';
  delay?: number;
  parallaxStrength?: number;
}

export default function FloatingSticker({ 
  src, 
  alt, 
  className = '', 
  size = 100,
  animation = 'float',
  delay = 0,
  parallaxStrength = 15,
}: FloatingStickerProps) {
  const mousePosition = useMouseParallax(parallaxStrength);
  
  return (
    <div
      className={`absolute pointer-events-none select-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
        transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
      data-hoverable
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-contain animate-${animation}`}
        style={{
          animationDelay: `${delay}s`,
        }}
      />
    </div>
  );
}
