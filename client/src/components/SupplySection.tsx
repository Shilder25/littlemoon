import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useTranslation } from '@/hooks/useTranslation';

export default function SupplySection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const t = useTranslation();
  
  return (
    <>
      {/* Yellow separator before Conservation Stats */}
      <div className="w-full h-2 bg-accent" data-testid="separator-yellow-top" />
      
      <section 
        ref={ref}
        className={`bg-secondary text-secondary-foreground py-20 px-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-accent text-center mb-16 uppercase"
            style={{
              textShadow: '2px 2px 0px #000000, 3px 3px 0px #000000'
            }}
            data-testid="text-conservation-title"
          >
            {t.supply.title}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-bold tracking-widest uppercase text-white" data-testid="text-total-label">
                {t.supply.total}
              </p>
              <h3 
                className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-accent text-bright-shimmer"
                style={{
                  textShadow: '3px 3px 0px #000000, 6px 6px 0px #000000'
                }}
                data-testid="text-total-amount"
              >
                1,864
              </h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-bold tracking-widest uppercase text-white" data-testid="text-conservation-label">
                {t.supply.conservation}
              </p>
              <h3 
                className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-accent text-bright-shimmer"
                style={{
                  textShadow: '3px 3px 0px #000000, 6px 6px 0px #000000'
                }}
                data-testid="text-conservation-amount"
              >
                633
              </h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-bold tracking-widest uppercase text-white" data-testid="text-wild-label">
                {t.supply.wild}
              </p>
              <h3 
                className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-accent text-bright-shimmer"
                style={{
                  textShadow: '3px 3px 0px #000000, 6px 6px 0px #000000'
                }}
                data-testid="text-wild-amount"
              >
                1,864
              </h3>
            </div>
          </div>
          
          <p className="text-lg md:text-xl text-white font-sans text-center mt-12 max-w-4xl mx-auto leading-relaxed">
            {t.supply.description}
          </p>
        </div>
      </section>
    
    {/* Yellow separator after Conservation Stats */}
    <div className="w-full h-2 bg-accent" data-testid="separator-yellow-bottom" />
    </>
  );
}
