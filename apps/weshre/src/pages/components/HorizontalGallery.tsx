import React, { useEffect, useRef, useState } from 'react';

const slides = [
  // { img: '/img/slider-1.png', text: 'All-in-one tool for all types of events' },
  { img: '/img/slider-1.png', text: 'All-in-one tool for all types of events' },
  { img: '/img/slider-2.png', text: 'Dedicated profiles depending on your needs' },
  { img: '/img/slider-3.png', text: 'Create your customized space in WeShre' },
  { img: '/img/slider-4.png', text: 'Easily manage your team members and staff' },
];

export const HorizontalGallery = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const setupHorizontalScroll = () => {
      const horizontalScrollElements = document.querySelectorAll('.horizontal-scroll-element') as NodeListOf<HTMLElement>;
      
      for (let i = 0; i < horizontalScrollElements.length; i++) {
        const scrollItem = horizontalScrollElements[i].getElementsByClassName('horizontal-scroll-item')[0] as HTMLElement;
        if (scrollItem && horizontalScrollElements[i].parentElement) {

          const isDesktop = window.innerWidth >= 1024;
          const totalWidth = isDesktop ? window.innerWidth * 2 : window.innerWidth * 4;
          scrollItem.style.width = `${totalWidth}px`;
          
          const sectionWidth = scrollItem.offsetWidth;
          console.log('Section width:', sectionWidth, 'Window width:', window.innerWidth, 'Desktop:', isDesktop);
          
          (horizontalScrollElements[i].parentElement as HTMLElement).style.height = `${
            window.innerHeight + sectionWidth - window.innerWidth
          }px`;
        }
      }
    };

    function transform(section: HTMLElement) {
      const parentElement = section.parentElement as HTMLElement;
      const scrollItem = section.getElementsByClassName('horizontal-scroll-item')[0] as HTMLElement;
      const scrollSection = section.querySelector('.horizontal-scroll-section') as HTMLElement;

      if (parentElement && scrollItem && scrollSection) {
        const offsetTop = parentElement.offsetTop;
        const sectionWidth = scrollItem.offsetWidth;

        let amount = window.scrollY - offsetTop;
        amount = amount < 0 ? 0 : amount;
        
        if (amount < sectionWidth - window.innerWidth) {
          scrollSection.style.transform = `translate3d(-${amount}px,0,0)`;
        }
      }
    }

    const handleScroll = () => {
      const horizontalScrollElements = document.querySelectorAll('.horizontal-scroll-element') as NodeListOf<HTMLElement>;
      for (let i = 0; i < horizontalScrollElements.length; i++) {
        transform(horizontalScrollElements[i]);
      }
    };

    const handleResize = () => {
      setupHorizontalScroll();
    };

    setTimeout(setupHorizontalScroll, 100);
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className='s-horizontal' ref={containerRef}>
      <div className="horizontal-scroll-element">
        <div className="horizontal-scroll-section">
          <div className="horizontal-scroll-item">
          {slides.map((slide, index) => (
            <div className="s-horizontal__slide" key={index}>
              <figure className={`figure-${index}`}>
                <img src={slide.img} alt="" role="presentation" loading="lazy" />
              </figure>
              <p className="s-horizontal__text">{slide.text}</p>
            </div>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
};