import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export default function Footer() {
  const t = useTranslation();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground bg-diagonal-lines text-background py-6 px-4 border-t-4 border-accent">
      <div className="max-w-4xl mx-auto text-center space-y-3">
        <h3 
          className="text-2xl font-display font-black uppercase tracking-wide text-accent text-bright-shimmer"
          style={{
            textShadow: '2px 2px 0px #000000'
          }}
        >
          {t.footer.title}
        </h3>
        
        <p className="text-sm font-bold uppercase tracking-wide text-accent text-bright-shimmer">
          {t.footer.copyright}
        </p>
        
        <Button
          size="icon"
          className="rounded-full border-2 border-accent bg-accent text-foreground w-10 h-10 shadow-md mt-2"
          onClick={scrollToTop}
          data-testid="button-scroll-top"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </div>
    </footer>
  );
}
