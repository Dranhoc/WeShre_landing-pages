import { Helmet } from 'react-helmet-async'
import { ReactSVG } from 'react-svg';
import Contact from '@/pages/components/contact/Contact'
import { useState } from 'react';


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
                <figure><img src="src/assets/images/dedicated-profiles/phone-1.png" alt="" /></figure>
                <p>Customize your profile at your image by choosing your color. Follow your friends and best event organizers so you don't miss a thing</p>
              </div>
            </div>
          
            <div className="content content--2">
              <h3 className='title'>Professional Profile</h3>
              <div className='s-compare__picture'>
                <figure><img src="src/assets/images/dedicated-profiles/phone-2.png" alt="" /></figure>
                <p>Manage all aspects of your organization in one place. Share your events, manage team, sell goods and memberships, create info points and news to better engage with your public</p>
              </div>
            </div>
          </div>
        </section>

        <div className="decor-radius"></div>

        <section className="s-pro-profile">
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
                  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque veritatis delectus quos commodi animi impedit, expedita culpa, quia quibusdam, officia dolores. Doloribus, laboriosam officiis similique voluptates in amet maxime adipisci iure deleniti vero rerum temporibus eaque ex error voluptatem! Unde deserunt ipsam voluptates molestias impedit hic quibusdam cum itaque consequuntur!</p>
                </div>
                <figure><img src="src/assets/images/dedicated-profiles/communication.png" alt="" /></figure>
              </>
            )}
            {currentTab === 1 && (
              <>
                <div className="text">
                  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque veritatis delectus quos commodi animi impedit, expedita culpa, quia quibusdam, officia dolores. Doloribus, laboriosam officiis similique voluptates in amet maxime adipisci iure deleniti vero rerum temporibus eaque ex error voluptatem! Unde deserunt ipsam voluptates molestias impedit hic quibusdam cum itaque consequuntur!</p>
                </div>
                <figure><img src="src/assets/images/dedicated-profiles/communication.png" alt="" /></figure>
              </>
            )}
            {currentTab === 2 && (
              <>
                <div className="text">
                  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque veritatis delectus quos commodi animi impedit, expedita culpa, quia quibusdam, officia dolores. Doloribus, laboriosam officiis similique voluptates in amet maxime adipisci iure deleniti vero rerum temporibus eaque ex error voluptatem! Unde deserunt ipsam voluptates molestias impedit hic quibusdam cum itaque consequuntur!</p>
                </div>
                <figure><img src="src/assets/images/dedicated-profiles/communication.png" alt="" /></figure>
              </>
            )}
            {currentTab === 3 && (
              <>
                <div className="text">
                  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque veritatis delectus quos commodi animi impedit, expedita culpa, quia quibusdam, officia dolores. Doloribus, laboriosam officiis similique voluptates in amet maxime adipisci iure deleniti vero rerum temporibus eaque ex error voluptatem! Unde deserunt ipsam voluptates molestias impedit hic quibusdam cum itaque consequuntur!</p>
                </div>
                <figure><img src="src/assets/images/dedicated-profiles/communication.png" alt="" /></figure>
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
              <p onClick={itemActive}>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Artist<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Label<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            <div className="faq__item">
              <button className='faq__button' onClick={itemActive}>Enterprise<ReactSVG src="/svg/chevron-down.svg" className='chevron'/></button>
              <p onClick={itemActive}>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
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
            <figure><img src="src/assets/images/dedicated-profiles/communication.png" alt="" /></figure>
          </div>
        </section>

        <Contact />

      </main>
    </>
  );
}