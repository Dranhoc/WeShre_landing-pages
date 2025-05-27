import { Helmet } from 'react-helmet-async'
import { useState } from 'react';
import { ReactSVG } from 'react-svg';
import ImageWithAnimation from '../components/ImageWithAnimation';

import Step0 from '/src/assets/images/event-az/step-0.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step1 from '/src/assets/images/event-az/step-1.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step2tab1 from '/src/assets/images/event-az/step-2-tab-1.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step2tab2 from '/src/assets/images/event-az/step-2-tab-2.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step2tab3 from '/src/assets/images/event-az/step-2-tab-3.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step3tab1 from '/src/assets/images/event-az/step-3-tab-1.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step3tab2 from '/src/assets/images/event-az/step-3-tab-2.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step3tab3 from '/src/assets/images/event-az/step-3-tab-3.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';


export default function EventAtoZ(){

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentTab, setCurrentTab] = useState(0);
  const [currentParticipantTab, setCurrentParticipantTab] = useState(0);
  const [currentOrganizerTab, setCurrentOrganizerTab] = useState(0);

  const changeCurrentIndex = (index: number) => {
    setCurrentIndex(index);
    setCurrentTab(0);
  };
  const changeCurrentTab = (index: number) => {
    setCurrentTab(index);
  };
  const changeCurrentParticipantTab = (index: number) => {
    setCurrentParticipantTab(index);
  };
  const changeCurrentOrganizerTab = (index: number) => {
    setCurrentOrganizerTab(index);
  };

  const getImageForStep = (index: number, tab: number): string => {
  switch (index) {
    case 0:
      return Step0;
    case 1:
      return Step1;
    case 2:
      if (tab === 0) return Step2tab1;
      if (tab === 1) return Step2tab2;
      if (tab === 2) return Step2tab3;
      break;
    case 3:
      if (tab === 0) return Step3tab1;
      if (tab === 1) return Step3tab2;
      if (tab === 2) return Step3tab3;
      break;
  }
  return Step0;
};

const Step4 = { 1:['Bringlist', '/svg/event-az/1.svg'], 
                2:['Form', '/svg/event-az/2.svg'], 
                3:['Teams & Group', '/svg/event-az/3.svg'],
                4:['Waitlist', '/svg/event-az/4.svg'],
                5:['Carpool', '/svg/event-az/5.svg'],
                6:['Co-host', '/svg/event-az/6.svg'],
                7:['Staff & To do', '/svg/event-az/7.svg'],
                8:['Event Marketplace', '/svg/event-az/8.svg'],
                9:['Split Counts', '/svg/event-az/9.svg'],
                10:['Sponsor', '/svg/event-az/10.svg'],
                11:['Tradeshow Space', '/svg/event-az/11.svg'],
                12:['Tournament', '/svg/event-az/12.svg'],
              }

  return(
    <>
    <Helmet>
      <title>WeShre</title>
      <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
      <meta property="og:title" content="Discover WeShre : The 360° social event platform" />
    </Helmet>

    <main className='m-event-az'>
      <section className='s-AtoZ'>
        <h1 className='title-small mb-40'>Event from A - Z</h1>

        <h2 className='max-w-[1000px] mb-60'>Seamlessly create & manage any type of event </h2>
        <div className="s-AtoZ__tabs">
          <h3 className='title-small items-center flex  gap-50'>Your event a few steps <ReactSVG src="/svg/long-arrow.svg"/></h3>
          <div className="tabs">
            <button className={currentIndex === 1 ? 'active' : ''} onClick={() => changeCurrentIndex(1)}>1</button>
            <button className={currentIndex === 2 ? 'active' : ''} onClick={() => changeCurrentIndex(2)}>2</button>
            <button className={currentIndex === 3 ? 'active' : ''} onClick={() => changeCurrentIndex(3)}>3</button>
            <button className={currentIndex === 4 ? 'active text-24' : 'text-24'} onClick={() => changeCurrentIndex(4)}>+</button>
          </div>
        </div>

        <div className={`s-AtoZ__tab ${currentIndex === 4 ? '!hidden' : ''}`}>
          <>
          {currentIndex !== 4 && ( 

            <ImageWithAnimation 
            srcSet={getImageForStep(currentIndex, currentTab)} 
            trigger={`${currentIndex}-${currentTab}`} 
            outTiming={100}
            animateInClass={'none'}
            animateOutClass={'none'}
            />
          )}
          
          {currentIndex === 0 && (
            <>
            <div className="s-AtoZ__text">
              <h4>Access the event creation tool via your profile</h4>
              <p>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            </>
          )}

          {currentIndex === 1 && (
            <>
              <div className="s-AtoZ__text">
              <h4>Define the event type and page </h4>
              <p>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level </p>
            </div>
            </>
          )}

          {currentIndex === 2 && (
            <>
            <div className="s-AtoZ__text">
              <h4>One place for your ticket sales and access control </h4>
              <div className="tabulations">
                <button onClick={() => changeCurrentTab(0)} className={`feature-btn ${currentTab === 0 ? 'active' : ''}`}>
                  Ticket sales
                </button>
                <button onClick={() => changeCurrentTab(1)} className={`feature-btn ${currentTab === 1 ? 'active' : ''}`}>
                  Addons
                </button>
                <button onClick={() => changeCurrentTab(2)}className={`feature-btn ${currentTab === 2 ? 'active' : ''}`}>
                  Access  control
                </button>
              </div>
              <div className="tabulation">
                  {currentTab === 0 && (
                    <>
                    <p>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level </p>
                    </>
                  )}
                  {currentTab === 1 && (
                    <>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse qui pariatur, ea vero delectus optio quidem error tenetur eligendi, eos fugiat nesciunt quaerat amet iusto molestias at. Assumenda, ad adipisci.</p>
                    </>
                  )}
                  {currentTab === 2 && (
                    <>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum velit illum inventore perferendis sapiente dolorum nam quis, molestiae nulla cumque reiciendis dolore dignissimos doloremque deleniti explicabo a maxime labore. Minima?</p>
                    </>
                  )}
              </div>
            </div>
            </>
          )}
          {currentIndex === 3 && (
            <>
            <div className="s-AtoZ__text">
              <h4>Define the visibility of your event</h4>
              <div className="tabulations">
                <button onClick={() => changeCurrentTab(0)} className={`feature-btn ${currentTab === 0 ? 'active' : ''}`}>
                  Public
                </button>
                <button onClick={() => changeCurrentTab(1)} className={`feature-btn ${currentTab === 1 ? 'active' : ''}`}>
                  Private
                </button>
                <button onClick={() => changeCurrentTab(2)}className={`feature-btn ${currentTab === 2 ? 'active' : ''}`}>
                  Custom
                </button>
              </div>
              <div className="tabulation">
                  {currentTab === 0 && (
                    <>
                    <p>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level </p>
                    </>
                  )}
                  {currentTab === 1 && (
                    <>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse qui pariatur, ea vero delectus optio quidem error tenetur eligendi, eos fugiat nesciunt quaerat amet iusto molestias at. Assumenda, ad adipisci.</p>
                    </>
                  )}
                  {currentTab === 2 && (
                    <>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum velit illum inventore perferendis sapiente dolorum nam quis, molestiae nulla cumque reiciendis dolore dignissimos doloremque deleniti explicabo a maxime labore. Minima?</p>
                    </>
                  )}
              </div>
            </div>
     
            </>
            )}
          </>
          </div>  

            {currentIndex === 4 && (
              <>
              <h4 className='text-24 font-semibold mb-35'>Activate our plugin features depending on your event’s needs</h4>
              <p className='text-15 font-medium max-w-[1000px] mb-80 lg:mb-150'>Access a variety of specific features tailored to meet the unique need of your events. These include features such as forms, listings, team, carpooling, co-hosting, staff and more. Depending on your event's requirements, you can activate or desactivate these features as needed. Below are the list of available plugins :</p>
              <div className="s-AtoZ__plugins">
                {Object.entries(Step4).map(([key, [label, svgPath]]) => (
                  <div key={key} className="s-AtoZ__plugin ">
                    <h5 >{label}</h5>
                    <div className="flex justify-between">
                      <figure>
                        <ReactSVG src={svgPath}/>
                      </figure>
                      <ReactSVG src='/svg/event-az/arrow.svg' className="self-end arrow" />
                    </div>
                  </div>
                ))}
              </div>
              </>
            )}

      </section>

      <section className='s-participant'>
        <h3 className='title-small-3 mb-20'>Event feed</h3>
        <p className='text-16 md:text-20 lg:text-24 font-medium !text-white max-w-[1000px] mb-40'>More than a simple ticket, the feed is where you connect with others before, during and after the event and find all you need for the smooth running of the event. The feed provides the different features.</p>
        <h4 className='title-small mb-60'>As a participant&nbsp;:</h4>

        <div className="tabulations tabulations--7tabs">
          <button onClick={() => changeCurrentParticipantTab(0)} className={`feature-btn ${currentParticipantTab === 0 ? 'active' : ''}`}>
            Ticket
          </button>
          <button onClick={() => changeCurrentParticipantTab(1)} className={`feature-btn ${currentParticipantTab === 1 ? 'active' : ''}`}>
            Public
          </button>
          <button onClick={() => changeCurrentParticipantTab(2)}className={`feature-btn ${currentParticipantTab === 2 ? 'active' : ''}`}>
            Guest List
          </button>
          <button onClick={() => changeCurrentParticipantTab(3)} className={`feature-btn ${currentParticipantTab === 3 ? 'active' : ''}`}>
            Shared Album
          </button>
          <button onClick={() => changeCurrentParticipantTab(4)} className={`feature-btn ${currentParticipantTab === 4 ? 'active' : ''}`}>
            Story
          </button>
          <button onClick={() => changeCurrentParticipantTab(5)}className={`feature-btn ${currentParticipantTab === 5 ? 'active' : ''}`}>
            Marketplace
          </button>
          <button onClick={() => changeCurrentParticipantTab(6)}className={`feature-btn ${currentParticipantTab === 6 ? 'active' : ''}`}>
            Plugins
          </button>
        </div>

      </section>

      <section className='s-organizer'>
        <h4 className='title-small mb-60'>As a organizer&nbsp;:</h4>

        <div className="tabulations tabulations--7tabs">
          <button onClick={() => changeCurrentOrganizerTab(0)} className={`feature-btn ${currentOrganizerTab === 0 ? 'active' : ''}`}>
            Scan
          </button>
          <button onClick={() => changeCurrentOrganizerTab(1)} className={`feature-btn ${currentOrganizerTab === 1 ? 'active' : ''}`}>
            Chat
          </button>
          <button onClick={() => changeCurrentOrganizerTab(2)}className={`feature-btn ${currentOrganizerTab === 2 ? 'active' : ''}`}>
            Guest List
          </button>
          <button onClick={() => changeCurrentOrganizerTab(3)} className={`feature-btn ${currentOrganizerTab === 3 ? 'active' : ''}`}>
            Shared Album
          </button>
          <button onClick={() => changeCurrentOrganizerTab(4)} className={`feature-btn ${currentOrganizerTab === 4 ? 'active' : ''}`}>
            Overview
          </button>
          <button onClick={() => changeCurrentOrganizerTab(5)}className={`feature-btn ${currentOrganizerTab === 5 ? 'active' : ''}`}>
            Orders
          </button>
          <button onClick={() => changeCurrentOrganizerTab(6)}className={`feature-btn ${currentOrganizerTab === 6 ? 'active' : ''}`}>
            Plugins
          </button>
        </div>  

      </section>

    </main>
    </>
  );
}