import { Helmet } from 'react-helmet-async'
import { useState } from 'react';
import { ReactSVG } from 'react-svg';
import ImageWithFade from '../components/ImageWithFade';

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

  const changeCurrentIndex = (index: number) => {
    setCurrentIndex(index);
    setCurrentTab(0);
  };
  const changeCurrentTab = (index: number) => {
    setCurrentTab(index);
  };

  const getImageForStep = (index: number, tab: number) => {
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
    default:
      return Step0; 
  }
};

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
          <h3 className='title-small flex gap-50'>Your event a few steps <ReactSVG src="/svg/long-arrow.svg"/></h3>
          <div className="tabs">
            <button className={currentIndex === 1 ? 'active' : ''} onClick={() => changeCurrentIndex(1)}>1</button>
            <button className={currentIndex === 2 ? 'active' : ''} onClick={() => changeCurrentIndex(2)}>2</button>
            <button className={currentIndex === 3 ? 'active' : ''} onClick={() => changeCurrentIndex(3)}>3</button>
            <button className={currentIndex === 4 ? 'active text-24' : 'text-24'} onClick={() => changeCurrentIndex(4)}>+</button>
          </div>
        </div>

        <div className="s-AtoZ__tab">
          <>
          <ImageWithFade
            srcSet={getImageForStep(currentIndex, currentTab)}
            trigger={`${currentIndex}-${currentTab}`}
          />
          
          {currentIndex === 0 && (
            <>
            {/* <figure><img srcSet={Step0} alt="" role="presentation" loading="lazy" /></figure> */}
            {/* <ImageWithFade srcSet={Step0} trigger={`${currentIndex}-${currentTab}`} /> */}
            <div className="s-AtoZ__text">
              <h4>Access the event creation tool via your profile</h4>
              <p>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level</p>
            </div>
            </>
          )}

          {currentIndex === 1 && (
            <>
              {/* <figure><img srcSet={Step1} alt="" role="presentation" loading="lazy" /></figure> */}
              {/* <ImageWithFade srcSet={Step1} trigger={`${currentIndex}-${currentTab}`} /> */}
              <div className="s-AtoZ__text">
              <h4>Define the event type and page </h4>
              <p>WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level WeShre is build to offer organizers a powerful tool but also to enhance participants experience and connection. WeShre brings the experience of finding and interacting around events to a whole new level </p>
            </div>
            </>
          )}

          {currentIndex === 2 && (
            <>
            {/* {currentTab === 0 && (
              // <figure><img srcSet={Step2} alt="" role="presentation" loading="lazy" /></figure>
              // <ImageWithFade srcSet={Step2} trigger={`${currentIndex}-${currentTab}`} />
            )}
            {currentTab === 1 && (
              // <figure><img srcSet={Step1} alt="" role="presentation" loading="lazy" /></figure>
              // <ImageWithFade srcSet={Step1} trigger={`${currentIndex}-${currentTab}`} />
            )}
            {currentTab === 2 && (
              // <figure><img srcSet={Step3} alt="" role="presentation" loading="lazy" /></figure>
              // <ImageWithFade srcSet={Step3} trigger={`${currentIndex}-${currentTab}`} />
            )} */}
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
            {/* {currentTab === 0 && (
              // <figure><img srcSet={Step3} alt="" role="presentation" loading="lazy" /></figure>
              <ImageWithFade srcSet={Step3} trigger={`${currentIndex}-${currentTab}`} />
            )}
            {currentTab === 1 && (
              // <figure><img srcSet={Step1} alt="" role="presentation" loading="lazy" /></figure>
              <ImageWithFade srcSet={Step1} trigger={`${currentIndex}-${currentTab}`} />
            )}
            {currentTab === 2 && (
              // <figure><img srcSet={Step2} alt="" role="presentation" loading="lazy" /></figure>
              <ImageWithFade srcSet={Step2} trigger={`${currentIndex}-${currentTab}`} />
            )} */}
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
            {currentIndex === 4 && (
              <>
              Index 4
              </>
            )}
          </>
        </div>

      </section>

    </main>
    </>
  );
}