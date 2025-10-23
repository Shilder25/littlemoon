import { useScrollReveal } from '@/hooks/useScrollReveal';
import AnimatedTitle from './AnimatedTitle';
import { useTranslation } from '@/hooks/useTranslation';

export default function ManifestoTextSection() {
  const { ref: ref1, isVisible: isVisible1 } = useScrollReveal(0.15);
  const { ref: ref2, isVisible: isVisible2 } = useScrollReveal(0.15);
  const { ref: ref3, isVisible: isVisible3 } = useScrollReveal(0.15);
  const { ref: ref4, isVisible: isVisible4 } = useScrollReveal(0.15);
  const t = useTranslation();

  return (
    <>
      {/* Section 1 */}
      <section 
        ref={ref1}
        className="bg-primary bg-grid-pattern py-32 px-6"
      >
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {isVisible1 && (
            <>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter" data-testid="text-manifesto-chase">
                <AnimatedTitle 
                  text={t.manifesto.section1Title1}
                  className="text-foreground"
                  style={{
                    textShadow: '3px 3px 0px rgba(0,0,0,0.3)',
                  }}
                />
              </div>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter">
                <AnimatedTitle 
                  text={t.manifesto.section1Title2}
                  className="text-accent text-bright-shimmer"
                  style={{
                    textShadow: '3px 3px 0px #000000, 4px 4px 0px #000000',
                  }}
                />
              </div>
            </>
          )}
        </div>
      </section>

      {/* Section 2 */}
      <section 
        ref={ref2}
        className="bg-foreground bg-diagonal-lines py-32 px-6"
      >
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {isVisible2 && (
            <>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter" data-testid="text-manifesto-protect">
                <AnimatedTitle 
                  text={t.manifesto.section2Title1}
                  className="text-white"
                  style={{
                    textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
                  }}
                />
              </div>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter">
                <AnimatedTitle 
                  text={t.manifesto.section2Title2}
                  className="text-accent text-bright-shimmer"
                  style={{
                    textShadow: '3px 3px 0px #000000, 4px 4px 0px #000000',
                  }}
                />
              </div>
            </>
          )}
        </div>
      </section>

      {/* Section 3 */}
      <section 
        ref={ref3}
        className="bg-primary bg-grid-pattern py-32 px-6"
      >
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {isVisible3 && (
            <>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter" data-testid="text-manifesto-world">
                <AnimatedTitle 
                  text={t.manifesto.section3Title1}
                  className="text-foreground"
                  style={{
                    textShadow: '2px 2px 0px rgba(0,0,0,0.3)',
                  }}
                />
              </div>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter mt-12">
                <AnimatedTitle 
                  text={t.manifesto.section3Title2}
                  className="text-accent text-bright-shimmer"
                  style={{
                    textShadow: '3px 3px 0px #000000, 4px 4px 0px #000000',
                  }}
                />
              </div>
            </>
          )}
        </div>
      </section>

      {/* Section 4 */}
      <section 
        ref={ref4}
        className="bg-primary bg-diagonal-lines py-32 px-6"
      >
        <div className="max-w-5xl mx-auto text-center space-y-12">
          {isVisible4 && (
            <>
              <div className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-tight tracking-tighter">
                <AnimatedTitle 
                  text={t.manifesto.section4Title1}
                  className="text-foreground"
                  style={{
                    textShadow: '3px 3px 0px rgba(0,0,0,0.3)',
                  }}
                />
              </div>
              <div className="text-6xl md:text-8xl lg:text-9xl font-display font-black uppercase tracking-tighter">
                <AnimatedTitle 
                  text={t.manifesto.section4Title2}
                  className="text-accent text-bright-shimmer"
                  style={{
                    textShadow: '4px 4px 0px #000000, 5px 5px 0px #000000, 6px 6px 0px #000000',
                  }}
                />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
