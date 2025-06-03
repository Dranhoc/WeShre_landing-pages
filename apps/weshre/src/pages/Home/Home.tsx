import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async'
import DiscoverFeature from './components/DiscoverFeature';
import HomeSlider from './components/HomeSlider';
import Contact from '../components/contact/Contact'
import { ReactSVG } from 'react-svg';
import { Link } from 'react-router-dom';
import ButtonToAnchor from '../components/ButtonToAnchor';

import WelcomePhone from '/src/assets/images/welcome-bg-iphone.png?w=200;300;&format=webp&quality=90&as=srcset&imagetools';
import AtoZ from '/src/assets/images/web.png?w=250;800;1200;1600&format=webp&quality=90&as=srcset&imagetools';
import BGHero from '/src/assets/images/background-hero.png?w=250;800;1200;1600;2000&format=webp&quality=90&as=srcset&imagetools';
import Dashboard1 from '/src/assets/images/dashboard.png?w=250;400;800;&format=webp&quality=90&as=srcset&imagetools';
import Dashboard2 from '/src/assets/images/dashboard-2.png?w=250;400;800;&format=webp&quality=90&as=srcset&imagetools';


export default function Home(){

  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const changeIndex = (index: number) => {
    setCurrentIndex(index);
  };

  return (
  <>
      <Helmet>
        <title>WeShre : The 360° social event platform</title>
        <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
        <meta property="og:title" content="Discover WeShre : The 360° social event platform" />
      </Helmet>

      <main>
        <section className="s-welcome overflow-x-hidden">
          <div className="ws-title">
            <h1 className='title'>The <span className="text-gradient">360°</span> Social Event Platform</h1>
            <h2 className='text'>{t('login.social_network')}</h2>
          </div>
          <figure className="s-welcome__picture">
            <div className="decor-blur"></div>
            <img srcSet={WelcomePhone} alt="Smartphone with the WeShre app" />
          </figure>
        </section>
  
        <section className='s-presentation'>
          <h2>WeShre is the social event platform designed to connect people in real life by providing all you need to create events & build communities </h2>
          {/* <img id="AtoZ" srcSet={AtoZ}  alt="presentation illustration with a web" loading='lazy'/> */}
         
            <div className="hexagon">
                <ReactSVG src="/svg/logo-hexagon.svg"></ReactSVG>
                <div className="line-1"><Link className='link' to="/dedicated-profiles/">Social&nbsp;Network</Link></div>
                <div className="line-2"><Link className='link' to="/customized-space/">Your&nbsp;Customized&nbsp;Space</Link></div>
                <div className="line-3"><ButtonToAnchor className="link" anchor="#dashboard">Dashboard</ButtonToAnchor></div>
                <div className="line-4"><Link className='link' to="/profiles/">Team&nbsp;management</Link></div>
                <div className="line-5"><Link className='link' to="/profiles/">Dedicated&nbsp;Profile</Link></div>
                <div className="line-6"><Link className='link' to="/event-az/">Event&nbsp;From&nbsp;A&nbsp;to&nbsp;Z</Link></div>
            </div>
          
        </section>
  
        <section className='s-hero-text'>
          <h3>Whether it's planning big or small events with friends, your community or to meet new people WeShre is there for you! </h3>
          <img srcSet={BGHero} alt="" role="presentation" loading='lazy' />
        </section>
  
        <div className="s-horizontal px-20 sm:px-60" >
          <h3 id="discover" className="s-horizontal__title">Discover WeShre</h3>
          <HomeSlider />
        </div>
  
  
  
        <section className="s-discover">
          <div className="ws-title">
            <h3 className='title'>Discover <span className="text-gradient">amazing events</span> and connect, chat, have fun with other users</h3>
            <p className='text'>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
          </div>
          <div className="s-discover__features">
            <div className='s-discover__tabs'>
              <button onClick={() => changeIndex(0)} className={`feature-btn ${currentIndex === 0 ? 'active' : ''}`}>
                Interact around events
              </button>
              <button onClick={() => changeIndex(1)} className={`feature-btn ${currentIndex === 1 ? 'active' : ''}`}>
                Chats & Groups
              </button>
              <button onClick={() => changeIndex(2)}className={`feature-btn ${currentIndex === 2 ? 'active' : ''}`}>
                Follow friends & organizers
              </button>
            </div>
            <DiscoverFeature index={currentIndex} />
          </div>
        </section>
  
  
        <section id="dashboard" className="s-dashboard">
          <div className="ws-title !mb-0">
            <h3 className='title'>Dashboard with <span className="text-gradient">real-time data</span> & analytics</h3>
            <p className='text'>Take full control of your event with WeShre’s real-time dashboards. Get instant insights into every aspect of your event—from ticket sales and entry trends to attendee behavior and community metrics. WeShre keeps you connected to what’s happening in the moment, so you can make quick, confident decisions and ensure everything runs smoothly.</p>
          </div>
          <div className='s-dashboard__images'>
            <figure><img className="s-dashboard__image-1" srcSet={Dashboard1} alt="3 weshre's mobile dashboards" loading="lazy"/></figure>
            <figure><img className="s-dashboard__image-2" srcSet={Dashboard2} alt="screen with the weshre's desktop dashboard" loading="lazy"/></figure>
          </div>
        </section>
      </main>


      <Contact />


  </>
   
  );
};

