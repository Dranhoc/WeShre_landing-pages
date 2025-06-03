import { useState, useEffect, useRef } from 'react';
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

    const hexagonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hexagonElement = hexagonRef.current;
    if (!hexagonElement) return;

    // Fonction pour ajouter les classes hover
    const handleMouseEnter = (event: Event) => {
      const target = event.target as HTMLElement;
      
      // Vérifier si l'élément a une classe link--X
      const linkMatch = target.className.match(/link--(\d+)/);
      
      if (linkMatch) {
        const linkNumber = linkMatch[1];
        
        // Ajouter la classe hovered à la line correspondante
        const lineElement = hexagonElement.querySelector(`.line-${linkNumber}`);
        if (lineElement) {
          lineElement.classList.add('hovered');
        }
        
        // Ajouter la classe hovered au svg-hexagon
        const svgElement = hexagonElement.querySelector('.svg-hexagon');
        if (svgElement) {
          svgElement.classList.add('hovered');
        }
      }
    };

    // Fonction pour retirer les classes hover
    const handleMouseLeave = (event: Event) => {
      const target = event.target as HTMLElement;
      
      // Vérifier si l'élément a une classe link--X
      const linkMatch = target.className.match(/link--(\d+)/);
      
      if (linkMatch) {
        const linkNumber = linkMatch[1];
        
        // Retirer la classe hovered de la line correspondante
        const lineElement = hexagonElement.querySelector(`.line-${linkNumber}`);
        if (lineElement) {
          lineElement.classList.remove('hovered');
        }
        
        // Retirer la classe hovered du svg-hexagon
        const svgElement = hexagonElement.querySelector('.svg-hexagon');
        if (svgElement) {
          svgElement.classList.remove('hovered');
        }
      }
    };

    // Ajouter les event listeners à tous les links
    const links = hexagonElement.querySelectorAll('.link');
    links.forEach(link => {
      link.addEventListener('mouseenter', handleMouseEnter);
      link.addEventListener('mouseleave', handleMouseLeave);
    });

    // Cleanup function
    return () => {
      links.forEach(link => {
        link.removeEventListener('mouseenter', handleMouseEnter);
        link.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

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
         
              <div className="hexagon" ref={hexagonRef}>
                  <ReactSVG className="svg-hexagon" src="/svg/logo-hexagon.svg"></ReactSVG>

                  <div className="line line-1"></div>
                  <ButtonToAnchor className='link link--1' anchor="/#discover" navigationType="anchor" offset={10}>Social&nbsp;Network</ButtonToAnchor>

                  <div className="line line-2"></div>
                  <Link className='link link--2' to="/customized-space/">Your&nbsp;Customized&nbsp;Space</Link>

                  <div className="line line-3"></div>
                  <ButtonToAnchor className="link link--3" anchor="#dashboard" navigationType="anchor" offset={10}>Dashboard</ButtonToAnchor>

                  <div className="line line-4"></div>
                  <ButtonToAnchor className='link link--4' anchor="/profiles/#manage-team" navigationType="anchor" offset={10}>Team&nbsp;management</ButtonToAnchor>

                  <div className="line line-5"></div>
                  <Link className='link link--5' to="/profiles/">Dedicated&nbsp;Profile</Link>

                  <div className="line line-6"></div>
                  <Link className='link link--6' to="/event-az/">Event&nbsp;From&nbsp;A&nbsp;to&nbsp;Z</Link>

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

