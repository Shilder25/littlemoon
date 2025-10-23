import NavigationHeader from '@/components/NavigationHeader';
import HeroSection from '@/components/HeroSection';
import ScrollingBanner from '@/components/ScrollingBanner';
import ProsperitySection from '@/components/ProsperitySection';
import SupplySection from '@/components/SupplySection';
import AutoScrollCarousel from '@/components/AutoScrollCarousel';
import LittleMoonGallery from '@/components/LittleMoonGallery';
import ManifestoTextSection from '@/components/ManifestoTextSection';
import DexscreenerSection from '@/components/DexscreenerSection';
import ScrollIndicators from '@/components/ScrollIndicators';
import Footer from '@/components/Footer';
import { useTranslation } from '@/hooks/useTranslation';
import pandaBirth from '@assets/generated_images/Newborn_panda_birth_stage_7ce47899.png';
import panda100Days from '@assets/generated_images/Panda_100_days_old_fe76829f.png';
import pandaPlay from '@assets/generated_images/Playful_baby_panda_5563e38e.png';
import pandaFuture from '@assets/generated_images/Panda_future_bamboo_forest_2667ebec.png';

export default function Home() {
  const t = useTranslation();

  const carouselItems = [
    {
      image: pandaBirth,
      number: '01',
      title: t.carousel.card1Title,
      subtitle: t.carousel.card1Subtitle,
      chinese: t.carousel.card1Chinese,
    },
    {
      image: panda100Days,
      number: '02',
      title: t.carousel.card2Title,
      subtitle: t.carousel.card2Subtitle,
      chinese: t.carousel.card2Chinese,
    },
    {
      image: pandaPlay,
      number: '03',
      title: t.carousel.card3Title,
      subtitle: t.carousel.card3Subtitle,
      chinese: t.carousel.card3Chinese,
    },
    {
      image: pandaFuture,
      number: '04',
      title: t.carousel.card4Title,
      subtitle: t.carousel.card4Subtitle,
      chinese: t.carousel.card4Chinese,
    },
  ];

  return (
    <div className="min-h-screen">
      <ScrollIndicators />
      <NavigationHeader />
      
      {/* Add top spacing to account for fixed header */}
      <div className="pt-24">
        <ScrollingBanner text={t.scrollingBanner} />
      </div>
      
      <div className="bg-grid-pattern-subtle">
        <HeroSection />
      </div>
      
      <div className="bg-diagonal-lines">
        <ProsperitySection />
      </div>
      
      <div className="bg-grid-pattern">
        <SupplySection />
      </div>
      
      <div className="bg-foreground">
        <AutoScrollCarousel items={carouselItems} />
      </div>
      
      <LittleMoonGallery />
      
      <ManifestoTextSection />
      
      <DexscreenerSection />
      
      <Footer />
    </div>
  );
}
