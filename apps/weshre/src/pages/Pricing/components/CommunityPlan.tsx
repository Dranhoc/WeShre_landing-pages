import { useEffect } from 'react';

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
      const isMobileNow = window.innerWidth <= 1024;
      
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
        <h4 className='title-small-3'>Build your dream community</h4>
        <div className="s-community__grid">
          <button className="s-community__item item-1">
            <span className="type">Freemium</span>
            <span className="price">Free</span>
          </button>

          <button className="s-community__item item-2">
            <span className="type">Small</span>
            <div className="s-community__wrapper-content">
              <div className="s-community__content">
                <ul>
                  <li><strong>1</strong> community</li>
                  <li><strong>500</strong> members</li>
                  <li><strong>1</strong> admin</li>
                </ul>
              </div>
              <span className="price">49<span className="euro">€</span></span>
            </div>
          </button>
          <button className="s-community__item item-3">
            <span className="type">Medium</span>
            <div className="s-community__wrapper-content">
              <div className="s-community__content">
                <ul>
                  <li><strong>1</strong> community</li>
                  <li><strong>1000</strong> members</li>
                  <li><strong>5</strong> admins</li>
                </ul>
              </div>
              <span className="price">129<span className="euro">€</span></span>
            </div>
          </button>
          <button className="s-community__item item-4">
            <span className="type">Professional</span>

            <div className="s-community__wrapper-content">
              <div className="s-community__content">
                <ul>
                  <li><strong>1</strong> community</li>
                  <li><strong>Custom</strong> members</li>
                  <li><strong>Custom</strong> admin</li>
                </ul>
              </div>
              <span className="price">99<span className="euro">€</span></span>
            </div>

          </button>
        </div>
      </section>
    </>
  );
}