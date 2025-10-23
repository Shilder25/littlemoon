import { Button } from '@/components/ui/button';
import FloatingSticker from './FloatingSticker';
import AnimatedTitle from './AnimatedTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useTranslation } from '@/hooks/useTranslation';
import bambooSticker from '@assets/image-removebg-preview (43)_1761154899341.png';
import pandaFaceSticker from '@assets/image_1761155038707.png';
import fortuneCharSticker from '@assets/image-removebg-preview (42)_1761154910362.png';
import restoreCharSticker from '@assets/image-removebg-preview (44)_1761154896869.png';
import coinSticker from '@assets/image-removebg-preview (45)_1761154948867.png';

export default function HeroSection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const t = useTranslation();

  return (
    <section 
      ref={ref}
      className={`relative min-h-[60vh] bg-primary overflow-hidden flex items-center justify-center px-4 py-8 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '30px 30px'
      }}
    >
      {/* Floating Stickers - Panda Theme with Better Distribution */}
      <FloatingSticker src={bambooSticker} alt="Bamboo" className="top-[8%] left-[3%]" size={140} animation="float" delay={0} parallaxStrength={20} />
      <FloatingSticker src={pandaFaceSticker} alt="Panda" className="top-[12%] left-[12%]" size={100} animation="wiggle" delay={0.8} parallaxStrength={15} />
      <FloatingSticker src={fortuneCharSticker} alt="Fortune Character" className="top-[10%] right-[5%]" size={130} animation="spin360" delay={1.2} parallaxStrength={25} />
      <FloatingSticker src={restoreCharSticker} alt="Restore Character" className="top-[35%] left-[5%]" size={110} animation="floatSlow" delay={1.8} parallaxStrength={10} />
      <FloatingSticker src={coinSticker} alt="Coin" className="top-[45%] right-[8%]" size={100} animation="wiggle" delay={2.5} parallaxStrength={18} />
      <FloatingSticker src={pandaFaceSticker} alt="Panda 2" className="bottom-[12%] left-[8%]" size={95} animation="spin360" delay={3} parallaxStrength={22} />
      <FloatingSticker src={bambooSticker} alt="Bamboo 2" className="bottom-[35%] right-[4%]" size={115} animation="float" delay={3.5} parallaxStrength={12} />
      <FloatingSticker src={coinSticker} alt="Coin 2" className="bottom-[30%] left-[18%]" size={90} animation="floatSlow" delay={4} parallaxStrength={28} />
      <FloatingSticker src={fortuneCharSticker} alt="Fortune 2" className="bottom-[15%] right-[12%]" size={105} animation="wiggle" delay={4.5} parallaxStrength={16} />
      <FloatingSticker src={restoreCharSticker} alt="Restore 2" className="bottom-[45%] right-[15%]" size={95} animation="spin360" delay={5} parallaxStrength={14} />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-7xl w-full overflow-x-hidden px-2">
        <AnimatedTitle
          text={t.hero.title1}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-10xl font-display font-black text-accent text-bright-shimmer uppercase mb-6 animate-fadeIn"
          style={{ 
            textShadow: '2px 2px 0px #000000, 3px 3px 0px #000000, 4px 4px 0px #000000'
          }}
        />
        <h2 
          className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground uppercase mb-4 animate-fadeIn" 
          style={{ 
            animationDelay: '0.2s',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif'
          }}
          data-testid="text-hero-subtitle"
        >
          {t.hero.title2}
        </h2>
        <p 
          className="text-2xl md:text-3xl text-foreground font-bold mb-2 animate-fadeIn" 
          style={{ 
            animationDelay: '0.3s',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif'
          }}
        >
          {t.hero.subtitle}
        </p>
        <p 
          className="text-2xl md:text-3xl text-foreground font-bold mb-6 animate-fadeIn" 
          style={{ 
            animationDelay: '0.4s',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif'
          }}
        >
          {t.hero.subtitle2}
        </p>
        <p 
          className="text-lg md:text-xl text-foreground max-w-3xl mx-auto mb-10 animate-fadeIn leading-relaxed" 
          style={{ 
            animationDelay: '0.5s',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif'
          }}
        >
          {t.hero.description}
        </p>
        <div 
          className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fadeIn" 
          style={{ animationDelay: '0.6s' }}
        >
          <Button 
            size="lg" 
            className="bg-foreground text-accent border-4 border-foreground font-bold text-xl px-10 py-7 rounded-sm uppercase"
            data-testid="button-follow"
            onClick={() => console.log('Follow clicked')}
          >
            {t.hero.button1}
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-4 border-foreground text-foreground bg-transparent font-bold text-xl px-10 py-7 rounded-sm uppercase"
            data-testid="button-join"
            onClick={() => console.log('Join clicked')}
          >
            {t.hero.button2}
          </Button>
        </div>
      </div>
    </section>
  );
}
