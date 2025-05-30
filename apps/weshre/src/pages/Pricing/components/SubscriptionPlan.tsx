import { useEffect } from 'react';

export default function SubscriptionPlan() {

  useEffect(() => {
    const isMobile = window.innerWidth <= 1280;
    
    if (isMobile) {
      const items = document.querySelectorAll('.s-subscription__item');
      
      items.forEach(item => {
        item.classList.add('mobile-active');
      });
    }
    
    const handleResize = () => {
      const items = document.querySelectorAll('.s-subscription__item');
      const isMobileNow = window.innerWidth <= 1024;
      
      items.forEach(item => {
        if (isMobileNow) {
          <span className="euro">item.classList.add('mobile-active');</span>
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
      <section className="s-subscription">
        <h4 className='title-small-3'>Subscription Plans Built for Every Organizer</h4>
        <div className="s-subscription__grid">
          <button className="s-subscription__item item-1">
            <span className="type">Freemium</span>
            <div className="s-subscription__content">
              <ul>
                <li>Feature 1</li>
                <li>Super Feature 2</li>
              </ul>
            </div>
            <span className="price">Free</span>
          </button>
          <button className="s-subscription__item item-2">
            <span className="type">Basic</span>
            <div className="s-subscription__content">
              <ul>
                <li>Feature 1</li>
                <li>Super Feature 2</li>
                <li>Super Mega Feature 3</li>
              </ul>
            </div>
            <span className="price">12,99<span className="euro">€</span></span>
          </button>
          <button className="s-subscription__item item-3">
            <span className="type">Intermediate</span>
            <div className="s-subscription__content">
              <ul>
                <li>Feature 1</li>
                <li>Super Feature 2</li>
                <li>Super Mega Feature 3</li>
                <li>Techno Feature 4</li>
                <li>Uber Feature 5</li>
              </ul>
            </div>
            <span className="price">29<span className="euro">€</span></span>
          </button>
          <button className="s-subscription__item item-4">
            <span className="type">Professional</span>
            <div className="s-subscription__content">
              <ul>
                <li>Feature 1</li>
                <li>Super Feature 2</li>
                <li>Super Mega Feature 3</li>
                <li>Techno Feature 4</li>
                <li>Uber Feature 5</li>
                <li>Ultra Turbo Feature 6 From The Sky</li>
                <li>Feature in the ass</li>
              </ul>
            </div>
            <span className="price">99<span className="euro">€</span></span>
          </button>
        </div>
      </section>
    </>
  );
}