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
      <section className="s-subscription" id="plans">
        <h4 className='title-small-3'>Subscription Plans Built for Every Organizer</h4>

        <div className="s-subscription__grid">

          <button className="s-subscription__item item-1">
            <div className="gradient-bg-1"></div>
            <span className="type">Freemium</span>
            <div className="s-subscription__content">
              <ul className='py-20'>
                <li>Unlimited event</li>
                <li>Up to 100 paid tickets per event</li>
                <li>1 admin in professional profile</li>
                <li>0.35€ + 5% fee per transaction</li>
                <li>Up to 200 marketing emails per day</li>
              </ul>
            </div>
            <span className="price">Free</span>
          </button>

          <button className="s-subscription__item item-2">
            <div className="gradient-bg-2"></div>
            <span className="type">Basic</span>
            <div className="s-subscription__content">
              <ul className='py-20'>
                <li>Unlimited event</li>
                <li>Up to 250 paid tickets per event</li>
                <li>5€ per event for unlimited paid tickets</li>
                <li>3 admins in professional profile</li>
                <li>0.35€ + 4% fee per transaction</li>
                <li>Up to 2000 marketing emails per day</li>
                <li>Up to 3 event plugin features at the same time</li>
              </ul>
            </div>
            <span className="price">12.99<span className="euro">€</span></span>
          </button>

          <button className="s-subscription__item item-3">
            <div className="gradient-bg-3"></div>
            <span className="type">Intermediate</span>
            <div className="s-subscription__content">
              <ul className='py-20 2xl:py-30'>
                <li>Unlimited event</li>
                <li>Up to 1000 paid tickets per event</li>
                <li>5€ per event for unlimited paid tickets</li>
                <li>5 admins in professional profile</li>
                <li>0.35€ + 3.5% fee per transaction</li>
                <li>Up to 6000 marketing emails per day</li>
                <li>Up to 5 event plugin features at the same time</li>
                <li>Advanced financial features in dashboard</li>
              </ul>
            </div>
            <span className="price">29<span className="euro">€</span></span>
          </button>

          <button className="s-subscription__item item-4">
            <div className="gradient-bg-4"></div>
            <span className="type">Professional</span>
            <div className="s-subscription__content">
              <ul className='py-20'>
                <li>Unlimited event</li>
                <li>Unlimited paid ticket</li>
                <li>Up to 10 admins in professional profile</li>
                <li>0.35€ + 3% fee per transaction</li>
                <li>Up to 10 000 marketing emails per day</li>
                <li>Access access to all plugin features at the same time</li>
                <li>Advanced financial features in dashboard</li>
              </ul>
            </div>
            <span className="price">99<span className="euro">€</span></span>
          </button>

        </div>
      </section>
    </>
  );
}