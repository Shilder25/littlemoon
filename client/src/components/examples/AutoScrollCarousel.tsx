import AutoScrollCarousel from '../AutoScrollCarousel';
import czImage from '@assets/generated_images/CZ_portrait_photo_723f7681.png';
import wangcaiImage from '@assets/generated_images/Wangcai_dog_mascot_character_04f97894.png';

export default function AutoScrollCarouselExample() {
  const items = [
    {
      image: czImage,
      number: '01',
      title: 'CHANGPENG ZHAO',
      subtitle: 'CRYPTO × BINANCE × VISION',
      chinese: '趙長鵬',
    },
    {
      image: wangcaiImage,
      number: '02',
      title: 'WANGCAI FORTUNE',
      subtitle: 'PROSPERITY × REBELLION × POWER',
      chinese: '旺財',
    },
    {
      image: czImage,
      number: '03',
      title: 'WANGCAI ANIMATION',
      subtitle: 'MOTION × ENERGY × FORTUNE',
      chinese: '動畫',
    },
  ];

  return (
    <div className="bg-foreground">
      <AutoScrollCarousel items={items} />
    </div>
  );
}
