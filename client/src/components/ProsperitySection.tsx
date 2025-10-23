import { useState } from 'react';
import { Button } from '@/components/ui/button';
import pandaImage from '@assets/generated_images/Mother_and_baby_panda_86ddcd43.png';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useTranslation } from '@/hooks/useTranslation';

export default function ProsperitySection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const [isHovered, setIsHovered] = useState(false);
  const t = useTranslation();
  
  return (
    <section 
      ref={ref}
      className={`bg-primary pt-0 pb-3 px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Container with skew animation */}
        <div 
          className="relative border-4 border-accent rounded-sm overflow-hidden transition-all duration-700"
          style={{
            transform: isHovered ? 'rotate(0deg)' : 'rotate(-2deg)',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)'
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="border-2 border-accent/30">
            <div className="bg-foreground p-10 md:p-16 lg:p-20">
              <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 items-center">
                {/* Image */}
                <div className="relative">
                  <div className="bg-background border-8 border-background p-4 rounded-sm">
                    <img 
                      src={pandaImage}
                      alt="Little Moon and Mother" 
                      className="w-full h-full object-cover"
                      data-testid="img-panda"
                    />
                  </div>
                </div>
                
                {/* Text content */}
                <div className="relative pl-8">
                  {/* Vertical yellow accent bar */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-accent" 
                    data-testid="accent-bar"
                  />
                  
                  <div className="space-y-6">
                    <h3 
                      className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-accent uppercase leading-tight"
                      style={{
                        textShadow: '2px 2px 0px #000000, 3px 3px 0px #000000'
                      }}
                      data-testid="text-section-title"
                    >
                      {t.prosperity.title}
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-accent uppercase">
                      {t.prosperity.subtitle}
                    </p>
                    <p className="text-lg md:text-xl text-background font-sans leading-relaxed">
                      {t.prosperity.description}
                    </p>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="border-2 border-accent text-accent bg-transparent font-bold text-base rounded-sm px-8 py-6 uppercase transition-all duration-300"
                      data-testid="button-explore"
                      onClick={() => console.log('Explore clicked')}
                    >
                      {t.dexscreener.button} →
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
