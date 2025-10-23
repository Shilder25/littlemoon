import { Button } from '@/components/ui/button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useTranslation } from '@/hooks/useTranslation';

export default function DexscreenerSection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const t = useTranslation();

  return (
    <section 
      ref={ref}
      className={`bg-primary bg-grid-pattern py-32 px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
    >
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <h2 
          className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-accent text-bright-shimmer uppercase leading-none"
          style={{
            textShadow: '3px 3px 0px #000000, 4px 4px 0px #000000, 5px 5px 0px #000000',
          }}
          data-testid="text-dexscreener-title"
        >
          {t.dexscreener.title}
        </h2>
        
        <p className="text-2xl md:text-3xl text-foreground font-sans max-w-3xl mx-auto">
          {t.dexscreener.description}
        </p>
        
        <Button
          size="lg"
          className="bg-foreground border-4 border-accent text-accent font-display font-black text-2xl px-16 py-8 rounded-sm uppercase transition-all duration-300"
          style={{
            textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
          }}
          data-testid="button-chart"
          onClick={() => console.log('Get involved clicked')}
        >
          {t.dexscreener.button} →
        </Button>
      </div>
    </section>
  );
}
