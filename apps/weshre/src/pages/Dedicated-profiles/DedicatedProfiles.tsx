import { Helmet } from 'react-helmet-async'
import { ReactSVG } from 'react-svg';
import Contact from '@/pages/components/contact/Contact'
import { useState } from 'react';

import Phone1 from '/src/assets/images/dedicated-profiles/phone-1.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Phone2 from '/src/assets/images/dedicated-profiles/phone-2.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';

import Tab0 from '/src/assets/images/dedicated-profiles/tab-0.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Tab1 from '/src/assets/images/dedicated-profiles/tab-1.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Tab2 from '/src/assets/images/dedicated-profiles/tab-2.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Tab3 from '/src/assets/images/dedicated-profiles/tab-3.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';

import Communication from '/src/assets/images/dedicated-profiles/communication.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';


export default function DedicatedProfiles(){

  const [currentTab, setCurrentTab] = useState(0);

  const changeCurrentTab = (index: number) => {
    setCurrentTab(index);
  };

  const itemActive = (event: React.MouseEvent<HTMLElement>) => {
  const target = event.currentTarget;
  const parent = target.parentElement;

  if (parent) {
    parent.classList.toggle('active');
  }
};

  return(
    <>

      <Helmet>
        <title>WeShre - Dedicated Profiles</title>
        <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
        <meta property="og:title" content="Discover WeShre : Dedicated Profiles" />
      </Helmet>

      <main className="m-customized-space">

        <section className='s-customized-space'>
          <h1 className='title-small mb-40 md:mb-60 lg:mb-80'>Dedicated Profiles</h1>
          <h2 className='mb-80 md:mb-120 lg:mb-150'>Whether your are a simple user or an organization, WeShre has what you need</h2>
        </section>
          
        <section className="s-compare">
          <div className='s-compare__wrapper'>
            <div className="content content--1">
              <h3 className='title'>User Profile</h3>
              <div className='s-compare__picture'>
                <figure><img srcSet={Phone1} alt="" role="presentation" /></figure>
                <p>Customize your profile at your image by choosing your color. Follow your friends and best event organizers so you don't miss a thing</p>
              </div>
            </div>
          
            <div className="content content--2">
              <h3 className='title'>Professional Profile</h3>
              <div className='s-compare__picture'>
                <figure><img srcSet={Phone2} alt="" role="presentation"/></figure>
                <p>Manage all aspects of your organization in one place. Share your events, manage team, sell goods and memberships, create info points and news to better engage with your public</p>
              </div>
            </div>
          </div>
        </section>

        <div className="decor-radius"></div>

        <section className="s-pro-profile" id="manage-team">
          <div className="tabulations tabulations--4tabs">
            <button onClick={() => changeCurrentTab(0)} className={`feature-btn ${currentTab === 0 ? 'active' : ''}`}>
              Create events
            </button>
            <button onClick={() => changeCurrentTab(1)} className={`feature-btn ${currentTab === 1 ? 'active' : ''}`}>
              Manage your team
            </button>
            <button onClick={() => changeCurrentTab(2)}className={`feature-btn ${currentTab === 2 ? 'active' : ''}`}>
              Post news
            </button>
            <button onClick={() => changeCurrentTab(3)}className={`feature-btn ${currentTab === 3 ? 'active' : ''}`}>
              Sell merch & membership
            </button>
          </div>

          <div className="tabulations--4tabs tabulations__content xl:pt-40">
            {currentTab === 0 && (
              <>
                <div className="text">
                  <p>Whether you're an individual or a professional, your WeShre profile gives you full access to our all-in-one event toolkit.</p>
                  <p>From private meetups to public festivals, you can organize, promote, and manage any type of event — all in one place.</p>
                  <ul>
                    <li>✔ Fast & Reliable Ticket Scanning</li>
                    <li>✔ Personal & Professional Profiles Welcome</li>
                    <li>✔ Easy Sharing, Smart Management, Powerful Features</li>
                  </ul>
                  <p>Your event, your way. WeShre makes it possible for everyone.</p>
                </div>
                <figure><img srcSet={Tab0} alt="Phone with the screen of the current tab" /></figure>
              </>
            )}
            {currentTab === 1 && (
              <>
                <div className="text">
                  <p>With a professional account, you can add team members to your profile, assign roles, and control permissions — so everyone has the right access to get things done efficiently.</p>
                  <ul>
                    <li>✔ Add Team Members to Your Pro Account</li>
                    <li>✔ Define Roles & Manage Permissions</li>
                    <li>✔ Collaborate Smoothly on All Your Events</li>
                  </ul>                
                  <p>From solo to full team — WeShre gives you the tools to grow and manage your event crew with ease.</p>
                </div>
                <figure><img srcSet={Tab1} alt="Phone with the screen of the current tab" /></figure>
              </>
            )}
            {currentTab === 2 && (
              <>
                <div className="text">
                  <p>With a professional account, you can create posts, polls, and forms to spark engagement and gather insights from your community — keeping everyone informed, involved, and inspired.</p>
                  <ul>
                    <li>✔ Share Updates and Announcements</li>
                    <li>✔ Launch Polls to Get Instant Feedback</li>
                    <li>✔ Create Custom Forms to Collect Info Easily</li>
                  </ul>
                  <p>From quick shoutouts to in-depth surveys — WeShre helps you connect with your audience and keep the conversation going.</p>
                </div>
                <figure><img srcSet={Tab2} alt="Phone with the screen of the current tab" /></figure>
              </>
            )}
            {currentTab === 3 && (
              <>
                <div className="text">
                  <p>With a professional account on WeShre, you can set up your own e-shop to offer products, services, or merchandise right from your profile.</p>
                  <ul>
                    <li>✔ Showcase and Sell Your Products</li>
                    <li>✔ Offer Extras Like Add-ons, Merch, or Digital Content</li>
                    <li>✔ Manage Orders Easily from Your Dashboard</li>
                  </ul>
                  <p>Whether you're an artist, a brand, or an event organizer, your e-shop is a powerful way to monetize your presence and serve your community — all without leaving the platform</p>
                </div>
                <figure><img srcSet={Tab3} alt="Phone with the screen of the current tab" /></figure>
              </>
            )}
          </div>

        </section>

        <section className='s-profiles-type'>

          <h3>Types of professional profiles</h3>
          <div className="faq">

            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>University <ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Association<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is built to empower associations with a smart, all-in-one solution to organize events, manage their community, and amplify their impact. At the same time, it enhances the experience for members — making it easier to discover, join, and engage with meaningful activities. WeShre brings the way associations connect with their audience to a whole new level.</p>
            </div>
            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Artist<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is built to give artists a dynamic platform to showcase their work, share their music, and connect with a live audience. Whether you're promoting a performance, an exhibition, or just a new track, WeShre helps you bring your art to life and reach people who truly care. WeShre takes the experience of discovering and engaging with creative talent to a whole new level.</p>
            </div>
            {/* <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Label<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div> */}
            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Enterprise<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre offers enterprises a powerful tool to manage internal events, streamline communication, and engage teams in a more human, dynamic way. From team-building activities to company-wide announcements, every experience is designed to reinforce your culture and keep your people connected. Whether you're organizing training sessions, internal meetups, or celebrating milestones, WeShre helps you bring your teams together and make every moment count.</p>
            </div>
             
          </div>

        </section>

        <section className='s-communication'>
          <div className="ws-title">
            <h3 className='title'>Make <span className="text-gradient">communication</span> across your team easy and well structured</h3> 
          </div>
          <div className="s-communication__content">
            <div className="text">
              <p><span>Channels</span> are build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level </p>
              <p><span>Groups</span> are build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            <figure><img srcSet={Communication} alt="Phone with the screen corresponding" /></figure>
          </div>
        </section>

        <Contact />

      </main>
    </>
  );
}