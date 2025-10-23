import CarouselCard from '../CarouselCard';
import czImage from '@assets/generated_images/CZ_portrait_photo_723f7681.png';

export default function CarouselCardExample() {
  return (
    <div className="p-8 bg-foreground">
      <CarouselCard
        image={czImage}
        number="01"
        title="CHANGPENG ZHAO"
        subtitle="CRYPTO × BINANCE × VISION"
        chinese="趙長鵬"
      />
    </div>
  );
}
