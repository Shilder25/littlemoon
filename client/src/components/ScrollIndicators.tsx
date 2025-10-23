import { useEffect, useState } from 'react';

export default function ScrollIndicators() {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      setIsVisible(scrollPosition > 100);
      
      const sections = document.querySelectorAll('section');
      let current = 0;
      
      sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop - windowHeight / 2 && 
            scrollPosition < sectionTop + sectionHeight - windowHeight / 2) {
          current = index;
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div 
      className={`fixed right-8 top-1/2 -translate-y-1/2 z-50 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      data-testid="scroll-indicators"
    >
      <div className="flex flex-col gap-4">
        {sections.map((section, index) => {
          const isActive = activeSection === index;
          const colors = ['#FFD700', '#FFFFFF', '#FFD700', '#FFFFFF', '#FFD700', '#FFFFFF', '#FFD700'];
          
          return (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                isActive ? 'scale-150' : 'scale-100 opacity-50 hover:opacity-100'
              }`}
              style={{
                backgroundColor: colors[index],
                boxShadow: isActive ? `0 0 10px ${colors[index]}` : 'none',
              }}
              onClick={() => {
                const sections = document.querySelectorAll('section');
                sections[index]?.scrollIntoView({ behavior: 'smooth' });
              }}
              data-testid={`scroll-indicator-${index}`}
            />
          );
        })}
      </div>
    </div>
  );
}
