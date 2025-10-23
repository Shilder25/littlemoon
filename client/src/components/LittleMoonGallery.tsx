import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useTranslation } from '@/hooks/useTranslation';
import littleMoon1 from '@assets/image_1761156960240.png';
import littleMoon2 from '@assets/image_1761156965601.png';
import littleMoon3 from '@assets/image_1761156979200.png';
import littleMoon4 from '@assets/image_1761156987311.png';
import littleMoon5 from '@assets/image_1761156990931.png';

export default function LittleMoonGallery() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const t = useTranslation();

  const photos = [
    { src: littleMoon1, alt: 'Little Moon with toys', delay: '0.3s' },
    { src: littleMoon2, alt: 'Little Moon lying down', delay: '0.4s' },
    { src: littleMoon3, alt: 'Little Moon playing with pink toy', delay: '0.5s' },
    { src: littleMoon4, alt: 'Little Moon with photo background', delay: '0.6s' },
    { src: littleMoon5, alt: 'Little Moon with pink bird toy', delay: '0.7s' },
  ];

  return (
    <section 
      ref={ref}
      className={`relative bg-background py-20 px-4 md:px-8 overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      data-testid="section-little-moon-gallery"
    >
      {/* Decorative background pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(255,215,0,0.1) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(255,215,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h2 
            className="text-5xl md:text-7xl font-black text-accent text-bright-shimmer uppercase mb-4"
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              textShadow: '3px 3px 0px #000000, 4px 4px 0px #000000'
            }}
            data-testid="text-gallery-title"
          >
            {t.gallery.title}
          </h2>
          <p 
            className="text-xl md:text-2xl text-foreground font-bold max-w-3xl mx-auto"
            style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif'
            }}
            data-testid="text-gallery-subtitle"
          >
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Photo Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative animate-fadeIn overflow-visible rounded-lg border-4 border-accent shadow-xl hover-elevate"
              style={{ animationDelay: photo.delay }}
              data-testid={`gallery-photo-${index + 1}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-auto rounded-md"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none rounded-md" />
            </div>
          ))}
        </div>

        {/* Caption */}
        <div className="text-center mt-8 animate-fadeIn" style={{ animationDelay: '0.9s' }}>
          <p 
            className="text-lg md:text-xl text-foreground/80 italic max-w-4xl mx-auto"
            style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif'
            }}
            data-testid="text-gallery-caption"
          >
            {t.gallery.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
