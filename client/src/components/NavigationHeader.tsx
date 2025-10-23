import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown, Languages } from 'lucide-react';
import { FaXTwitter, FaInstagram, FaTiktok } from 'react-icons/fa6';
import AnimatedTitle from './AnimatedTitle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';

export default function NavigationHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = useTranslation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b-8 border-foreground shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <AnimatedTitle 
          text={language === 'en' ? 'LITTLE MOON' : '小月亮'}
          as="h1"
          className="text-3xl md:text-4xl font-display font-black text-accent italic uppercase" 
          style={{
            textShadow: '4px 4px 0px #000000, 6px 6px 0px #000000, 8px 8px 0px #000000, 10px 10px 0px #000000'
          }}
        />

        {/* Center - Social Icons (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <Button size="icon" variant="ghost" className="text-foreground rounded-full bg-foreground/5 w-14 h-14" data-testid="button-twitter" onClick={() => window.open('https://x.com/littlemoonpanda', '_blank')}>
            <FaXTwitter className="h-7 w-7" />
          </Button>
          <Button size="icon" variant="ghost" className="text-foreground rounded-full bg-foreground/5 w-14 h-14" data-testid="button-instagram" onClick={() => window.open('https://www.instagram.com/p/DQB5adFieRN/', '_blank')}>
            <FaInstagram className="h-7 w-7" />
          </Button>
          <Button size="icon" variant="ghost" className="text-foreground rounded-full bg-foreground/5 w-14 h-14" data-testid="button-tiktok" onClick={() => window.open('https://v.douyin.com/kHJMtQ6ynh8/', '_blank')}>
            <FaTiktok className="h-7 w-7" />
          </Button>
        </div>

        {/* Right - Language Toggle & Join Button (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <div className="relative">
            <button
              className="flex items-center gap-2 px-4 py-2 bg-foreground/10 hover-elevate active-elevate-2 rounded-md transition-all duration-300 group cursor-pointer"
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              data-testid="button-language"
            >
              <Languages className="h-5 w-5 text-accent" />
              <span className="text-accent font-bold uppercase text-sm">
                {language === 'en' ? 'EN' : '中文'}
              </span>
              <ChevronDown className={`h-5 w-5 text-accent transition-all duration-300 ${isLanguageOpen ? 'rotate-180' : ''}`} />
            </button>
            {isLanguageOpen && (
              <div className="absolute top-full mt-3 right-0 bg-foreground/95 backdrop-blur-md border-4 border-accent rounded-lg p-2 min-w-32 shadow-2xl animate-scaleIn">
                <button 
                  className={`block w-full text-left px-4 py-3 hover-elevate active-elevate-2 rounded-md font-bold transition-colors ${language === 'en' ? 'text-accent' : 'text-accent/50'}`}
                  onClick={() => {
                    setLanguage('en');
                    setIsLanguageOpen(false);
                  }}
                  data-testid="button-lang-en"
                >
                  <span className="uppercase text-base">English</span>
                </button>
                
                <button 
                  className={`block w-full text-left px-4 py-3 hover-elevate active-elevate-2 rounded-md font-bold transition-colors ${language === 'zh' ? 'text-accent' : 'text-accent/50'}`}
                  onClick={() => {
                    setLanguage('zh');
                    setIsLanguageOpen(false);
                  }}
                  data-testid="button-lang-zh"
                >
                  <span className="text-base">中文</span>
                </button>
              </div>
            )}
          </div>

          <Button
            className="border-4 border-foreground bg-accent text-foreground font-bold text-lg px-8 py-6 rounded-sm uppercase"
            onClick={() => console.log('Join clicked')}
            data-testid="button-join"
          >
            {t.nav.join}
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          size="icon"
          className="md:hidden bg-accent text-foreground rounded-full w-12 h-12"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-testid="button-menu-toggle"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-accent border-t-4 border-foreground p-6 animate-fadeIn">
          <div className="flex flex-col gap-5">
            <div className="flex gap-2">
              <Button
                className={`flex-1 border-2 border-foreground font-bold text-base uppercase ${language === 'en' ? 'bg-foreground text-accent' : 'bg-transparent text-foreground'}`}
                onClick={() => setLanguage('en')}
                data-testid="button-lang-en-mobile"
              >
                EN
              </Button>
              <Button
                className={`flex-1 border-2 border-foreground font-bold text-base ${language === 'zh' ? 'bg-foreground text-accent' : 'bg-transparent text-foreground'}`}
                onClick={() => setLanguage('zh')}
                data-testid="button-lang-zh-mobile"
              >
                中文
              </Button>
            </div>
            
            <Button
              className="w-full border-2 border-foreground font-bold text-lg uppercase bg-foreground text-accent"
              onClick={() => console.log('Join clicked')}
              data-testid="button-join-mobile"
            >
              {t.nav.join}
            </Button>
            
            <div className="flex justify-center gap-4 pt-2">
              <Button size="icon" variant="ghost" className="bg-foreground/10 rounded-full" data-testid="button-twitter-mobile" onClick={() => window.open('https://x.com/littlemoonpanda', '_blank')}>
                <FaXTwitter className="h-6 w-6" />
              </Button>
              <Button size="icon" variant="ghost" className="bg-foreground/10 rounded-full" data-testid="button-instagram-mobile" onClick={() => window.open('https://www.instagram.com/p/DQB5adFieRN/', '_blank')}>
                <FaInstagram className="h-6 w-6" />
              </Button>
              <Button size="icon" variant="ghost" className="bg-foreground/10 rounded-full" data-testid="button-tiktok-mobile" onClick={() => window.open('https://v.douyin.com/kHJMtQ6ynh8/', '_blank')}>
                <FaTiktok className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
