import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function ManifestoSection() {
  const { ref, isVisible } = useScrollReveal(0.1);
  
  return (
    <section 
      ref={ref}
      className={`bg-primary text-foreground py-32 px-4 transition-all duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* First Block */}
        <div className="text-center space-y-10 animate-fadeIn">
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight uppercase" data-testid="text-manifesto-1">
            I DO NOT
          </h2>
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-display font-black text-accent leading-tight uppercase" data-testid="text-manifesto-2">
            CHASE WEALTH.
          </h2>
        </div>

        {/* Second Block */}
        <div className="text-center space-y-10 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight uppercase" data-testid="text-manifesto-3">
            I PROTECT
          </h2>
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-display font-black text-accent leading-tight uppercase" data-testid="text-manifesto-4">
            WHAT REMAINS
          </h2>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight uppercase" data-testid="text-manifesto-5">
            WHEN THE NOISE FADES.
          </h2>
        </div>

        {/* Third Block */}
        <div className="text-center space-y-10 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight uppercase" data-testid="text-manifesto-6">
            THE WORLD RUNS AFTER
          </h2>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight uppercase" data-testid="text-manifesto-7">
            NUMBERS, SHADOWS, AND HYPE.
          </h2>
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-display font-black text-accent leading-tight uppercase" data-testid="text-manifesto-8">
            BUT I WAIT.
          </h2>
        </div>

        {/* Final Block - Largest */}
        <div className="text-center space-y-8 animate-fadeIn" style={{ animationDelay: '0.9s' }}>
          <h2 className="text-8xl md:text-9xl lg:text-10xl xl:text-11xl font-display font-black text-accent leading-none uppercase" data-testid="text-manifesto-9">
            I AM WANGCAI
          </h2>
          <p className="text-4xl md:text-5xl font-bold" data-testid="text-manifesto-chinese">
            最後的守護者
          </p>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight uppercase" data-testid="text-manifesto-10">
            THE LAST GUARDIAN
          </h2>
        </div>
      </div>
    </section>
  );
}
