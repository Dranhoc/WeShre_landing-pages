import ButtonToAnchor from '@/pages/components/ButtonToAnchor';
import { useEffect } from 'react';
import { ReactSVG } from 'react-svg';


export default function CommunityPlan() {

  useEffect(() => {
    const isMobile = window.innerWidth <= 1280;
    
    if (isMobile) {
      const items = document.querySelectorAll('.s-community__item');
      
      items.forEach(item => {
        item.classList.add('mobile-active');
      });
    }
    
    const handleResize = () => {
      const items = document.querySelectorAll('.s-community__item');
      const isMobileNow = window.innerWidth <= 1280;
      
      items.forEach(item => {
        if (isMobileNow) {
          item.classList.add('mobile-active');
        } else {
          item.classList.remove('mobile-active');
        }
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <section className="s-community">
        <ButtonToAnchor anchor="#contact" navigationType="anchor" offset={(30)} className='btn-more'>
          <span>need more? <ReactSVG src='/svg/semi-arrow.svg'/></span>
        </ButtonToAnchor>
        <h4 className='title-small-3'>Build your dream community</h4>

        <div className="s-community__grid">

          <button className="s-community__item item-1">
            <div className="gradient-bg-1"></div>
            <span className="type">Freemium</span>
            <div className="s-community__content lg:!hidden">
                <ul>
                  <li>Join unlimited communities</li>
                </ul>
              </div>
            <div className="s-community__wrapper-content">
              <div className="s-community__content  !hidden lg:!flex">
                <ul className='!gap-5'>
                  <li>Join</li>
                  <li>unlimited</li>
                  <li>communities</li>
                </ul>
              </div>
              <span className="price">Free</span>
            </div>
          </button>

          <button className="s-community__item item-2">
            <div className="gradient-bg-2"></div>
            <span className="type">Small</span>
              <div className="s-community__content lg:!hidden">
                <ul>
                  <li><strong>1&nbsp;</strong>&nbsp;community</li>
                  <li><strong>500</strong> members</li>
                  <li><strong>1&nbsp;</strong> admin</li>
                </ul>
              </div>
            <div className="s-community__wrapper-content">
              <div className="s-community__content !hidden lg:!flex">
                <ul>
                  <li><strong>1&nbsp;</strong>&nbsp;community</li>
                  <li><strong>500</strong> members</li>
                  <li><strong>1&nbsp;</strong> admin</li>
                </ul>
              </div>
              <span className="price">49<span className="euro">€</span></span>
            </div>
          </button>

          <button className="s-community__item item-3">
            <div className="gradient-bg-3"></div>
            <span className="type">Medium</span>
            <div className="s-community__content sm:!hidden">
                <ul>
                  <li><strong>1&nbsp;</strong>&nbsp;community</li>
                  <li><strong>1000</strong> members</li>
                  <li><strong>5&nbsp;</strong> admins</li>
                </ul>
              </div>
            <div className="s-community__wrapper-content">
              
              <div className="s-community__content !hidden sm:!flex">
                <ul>
                  <li><strong>1&nbsp;</strong>&nbsp;community</li>
                  <li><strong>1000</strong> members</li>
                  <li><strong>5&nbsp;</strong> admins</li>
                </ul>
              </div>
              <span className="price">129<span className="euro">€</span></span>
            </div>
          </button>

          <button className="s-community__item item-4">
            <div className="gradient-bg-4"></div>
            <span className="type">Enterprise</span>
            <div className="s-community__wrapper-content">
              <div className="s-community__content">
                <ul>
                  <li><strong>1&nbsp;</strong>&nbsp;community</li>
                  <li><strong>custom</strong> members</li>
                  <li><strong>custom</strong> admins</li>
                </ul>
              </div>
              <ButtonToAnchor anchor="#contact" navigationType="anchor" offset={(30)} className='btn-contact'>Contact us</ButtonToAnchor>
            </div>
          </button>

        </div>

      </section>
    </>
  );
}