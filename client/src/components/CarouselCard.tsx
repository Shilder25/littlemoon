interface CarouselCardProps {
  image: string;
  number: string;
  title: string;
  subtitle: string;
  chinese: string;
}

export default function CarouselCard({ image, number, title, subtitle, chinese }: CarouselCardProps) {
  return (
    <div 
      className="relative flex-shrink-0 w-80 aspect-[3/4] overflow-hidden rounded-lg border-8 border-accent hover:scale-105 transition-all duration-500 group"
      data-testid={`card-carousel-${number}`}
      data-hoverable
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {/* Number Badge */}
      <div 
        className="absolute top-6 left-6 bg-foreground text-accent font-display font-black text-4xl px-6 py-3 rounded-md border-2 border-accent shadow-lg" 
        data-testid={`text-number-${number}`}
      >
        {number}
      </div>
      {/* Text Overlay - Slides up on hover */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground via-foreground/95 to-transparent text-background p-8 transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-2">
        <h3 className="text-2xl md:text-3xl font-display font-black mb-3 uppercase tracking-tight" data-testid={`text-title-${number}`}>
          {title}
        </h3>
        <p className="text-sm text-accent opacity-90 mb-3 font-sans font-bold tracking-wider">{subtitle}</p>
        <p className="text-2xl font-bold text-accent" data-testid={`text-chinese-${number}`}>{chinese}</p>
      </div>
    </div>
  );
}
