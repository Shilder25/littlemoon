import FloatingSticker from '../FloatingSticker';
import dragonSticker from '@assets/generated_images/Chinese_dragon_sticker_icon_7d4295f8.png';

export default function FloatingStickerExample() {
  return (
    <div className="relative w-full h-64 bg-primary">
      <FloatingSticker
        src={dragonSticker}
        alt="Dragon"
        className="top-20 left-20"
        size={120}
        animation="float"
      />
    </div>
  );
}
