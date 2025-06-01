import { Helmet } from 'react-helmet-async'
import { ReactSVG } from 'react-svg';
import Contact from '@/pages/components/contact/Contact'
import { useState } from 'react';
import BGHero from '/src/assets/images/background-hero-2.png?w=250;800;1200;1600;2400&format=webp&quality=90&as=srcset&imagetools';

import Phone0 from '/src/assets/images/finances/phone-1.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Phone1 from '/src/assets/images/finances/phone-0.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Phone2 from '/src/assets/images/finances/phone-2.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';

import Finance1 from '/src/assets/images/finances/financial-1.png?w=250;400;600;800;&format=webp&quality=90&as=srcset&imagetools';
import Finance2 from '/src/assets/images/finances/financial-2.png?w=250;400;600;800;&format=webp&quality=90&as=srcset&imagetools';


export default function Finances(){

  const [currentTab, setCurrentTab] = useState(0);

  const changeCurrentTab = (index: number) => {
    setCurrentTab(index);
  };

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const isActive = (index: number) => hoveredIndex === index || focusedIndex === index;

  return (
    <>

      <Helmet>
        <title>WeShre - Finances</title>
        <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
        <meta property="og:title" content="Discover WeShre : Finances" />
      </Helmet>

      <main className="m-finances">

        <section className='s-finances'>
          <div className="title">
            <h1 className='title-small mb-40 md:mb-60 lg:mb-80'>Payments & Finances</h1>
            <h2>Manage easily all your payments in one place</h2>
            <p>With WeShre, everything you need for your event lives in one powerful platform—payments included. From seamless ticket sales and cashless event orders to a fully integrated profile e-shop, our all-in-one payment system has you covered. Say goodbye to juggling multiple tools and hello to simplified, secure transactions that save you time and cut costs.</p>
          </div>

           <div className="tabulations !max-w-[940px] mx-auto">
            <button onClick={() => changeCurrentTab(0)} className={`feature-btn ${currentTab === 0 ? 'active' : ''}`}>
              Ticket sales
            </button>
            <button onClick={() => changeCurrentTab(1)} className={`feature-btn ${currentTab === 1 ? 'active' : ''}`}>
              Cashless event orders
            </button>
            <button onClick={() => changeCurrentTab(2)}className={`feature-btn ${currentTab === 2 ? 'active' : ''}`}>
              Profile’s e-shop
            </button>
          </div>

          <div className="tabulations__content !max-w-[940px] mx-auto xl:pt-40">
            {currentTab === 0 && (
              <>
                <div className="text">
                  <h3 className='title'>Ticket Sales Made Simple</h3>
                  <p>Boost ticket sales by selling directly on your event page with a smooth, built-in checkout experience. Monitor sales in real time and expand your audience</p>
                </div>
                <figure><img srcSet={Phone0} alt="" role="presentation"/></figure>
              </>
            )}
            {currentTab === 1 && (
              <>
                <div className="text">
                  <h3 className='title'>Brings the attendee’s payment experience to a new level </h3>
                  <p>Turn on the cashless payment system in <span className='!font-[400] underline'>your event marketplace</span> and unlock a smoother, more profitable experience. Let participants order food, drinks, and more directly from the event feed—no lines, no hassle. That means more sales for you, and more time for guests to enjoy the moment. Your team gets instant order notifications and can easily ping guests when their order is ready.</p>
                  <p>Fast, fun, and frictionless.</p>
                </div>
                <figure><img srcSet={Phone1} alt="" role="presentation"/></figure>
              </>
            )}
            
            {currentTab === 2 && (
              <>
                <div className="text">
                  <h3 className='title'>E-shop integration</h3>
                  <p>Easily launch your profile-linked e-shop and start selling with confidence. Whether you're offering merchandise, event add-ons, or exclusive experiences, everything is seamlessly integrated. All payments are processed through the same trusted system, giving you a smooth, secure, and hassle-free way to grow your revenue.</p>
                </div>
                <figure><img srcSet={Phone2} alt="" role="presentation"/></figure>
              </>
            )}
          </div>
        </section>

        <section className='s-hero-text s-hero-text--small'>
          <h3>One platform. Every payment. Total financial clarity. Start managing your event finances the smart way.</h3>
          <img srcSet={BGHero} alt="" role="presentation" loading='lazy' />
        </section>

        <section className="s-financial-hero">

            <h4 className={`!order-1 arrow-up ${isActive(0) ? 'hovered' : ''}`}>
              Complete Financial Overview <ReactSVG src="/svg/arrow-top-right.svg" />
            </h4>

            <h4 className={`!order-3 lg:!order-2 mt-50 lg:mt-0 arrow-up ${isActive(1) ? 'hovered' : ''}`}>
              Powerful Financial Management Tools <ReactSVG src="/svg/arrow-top-right.svg" />
            </h4>

            <button
              className="!order-2 lg:!order-3"
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setFocusedIndex(0)}
              onBlur={() => setFocusedIndex(null)}
            >
              <img srcSet={Finance1} alt="" role="presentation"/>
              <div className="overlay">
                <div>
                  <p>Get a full picture of your event's finances with WeShre’s powerful dashboard. Track income, view transaction histories, and monitor performance in real-time. It’s all right there, making it easy to stay on top of your event’s financial health. </p>
                  <ul>
                    <li>Real-time financial insights</li>
                    <li>Detailed transaction tracking</li>
                    <li>Customizable reports and analytics</li>
                  </ul>
                </div>
              </div>
            </button>

            <button
              className="!order-4"
              onMouseEnter={() => setHoveredIndex(1)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setFocusedIndex(1)}
              onBlur={() => setFocusedIndex(null)}
            >
              <img srcSet={Finance2} alt="" role="presentation" />
              <div className="overlay">
                <div>
                  <p>WeShre provides all the financial tools you need to stay organized and compliant. From generating invoices and managing taxes to handling payouts, everything is simplified and automated, leaving you with more time to focus on the event itself.</p>
                  <ul>
                    <li>Automated invoicing and tax calculations</li>
                    <li>Effortless payout management</li>
                    <li>Financial report exports with ease</li>
                  </ul>
                </div>
              </div>
            </button>

        </section>

        <Contact />
        

      </main>
    </>
  );
}