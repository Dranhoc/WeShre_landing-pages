import { useEffect, ReactNode } from 'react';

interface HorizontalScrollSectionProps {
  children: ReactNode;
}

// Composant qui gère un scroll horizontal contrôlé par le scroll vertical
const HorizontalScrollSection = ({ children }: HorizontalScrollSectionProps) => {
  useEffect(() => {
    const horizontalScrollElements = Array.from(
      document.querySelectorAll('.horizontal-scroll-element')
    ) as HTMLElement[];

    for (let i = 0; i < horizontalScrollElements.length; i++) {
      const scrollItem = horizontalScrollElements[i].getElementsByClassName(
        'horizontal-scroll-item'
      )[0] as HTMLElement | undefined;

      const parent = horizontalScrollElements[i].parentElement as HTMLElement | null;

      if (scrollItem && parent) {
        const sectionWidth = scrollItem.offsetWidth;

        parent.style.height = `${
          window.innerHeight + sectionWidth - window.innerWidth
        }px`;
      }
    }

    const transform = (section: HTMLElement) => {
      const parentElement = section.parentElement as HTMLElement | null;
      const scrollItem = section.getElementsByClassName(
        'horizontal-scroll-item'
      )[0] as HTMLElement | undefined;
      const scrollSection = section.querySelector(
        '.horizontal-scroll-section'
      ) as HTMLElement | null;

      if (parentElement && scrollItem && scrollSection) {
        const offsetTop = parentElement.offsetTop;
        const sectionWidth = scrollItem.offsetWidth;

        let amount = window.scrollY - offsetTop;
        amount = Math.max(0, amount);

        if (amount < sectionWidth - window.innerWidth) {
          scrollSection.style.transform = `translate3d(-${amount}px,0,0)`;
        }
      }
    };

    const handleScroll = () => {
      for (let i = 0; i < horizontalScrollElements.length; i++) {
        transform(horizontalScrollElements[i]);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="horizontal-scroll-container">
      <div className="horizontal-scroll-element overflow-hidden sticky top-0 h-screen">
        <div className="horizontal-scroll-section will-change-transform flex justify-between items-center">
          <div className="horizontal-scroll-item flex flex-shrink-0 h-screen">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalScrollSection;
