import { Helmet } from 'react-helmet-async'
import { useState } from 'react';
import { ReactSVG } from 'react-svg';
import ImageWithAnimation from '../components/ImageWithAnimation';
import Contact from '@/pages/components/contact/Contact'

import Step0 from '/src/assets/images/event-az/step-0.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step1 from '/src/assets/images/event-az/step-1.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step2tab1 from '/src/assets/images/event-az/step-2-tab-1.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step2tab2 from '/src/assets/images/event-az/step-2-tab-2.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step2tab3 from '/src/assets/images/event-az/step-2-tab-3.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step3tab1 from '/src/assets/images/event-az/step-3-tab-1.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step3tab2 from '/src/assets/images/event-az/step-3-tab-2.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';
import Step3tab3 from '/src/assets/images/event-az/step-3-tab-3.png?w=250;350;450;600;&format=webp&quality=90&as=srcset&imagetools';

import Participant0 from '/src/assets/images/event-az/participant-0.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Participant1 from '/src/assets/images/event-az/participant-1.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Participant2 from '/src/assets/images/event-az/participant-2.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Participant3 from '/src/assets/images/event-az/participant-3.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Participant4 from '/src/assets/images/event-az/participant-4.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Participant5 from '/src/assets/images/event-az/participant-5.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Participant6 from '/src/assets/images/event-az/participant-6.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';


import Organizer0 from '/src/assets/images/event-az/organizer-0.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Organizer1 from '/src/assets/images/event-az/organizer-1.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Organizer2 from '/src/assets/images/event-az/organizer-2.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Organizer3 from '/src/assets/images/event-az/organizer-3.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Organizer4 from '/src/assets/images/event-az/organizer-4.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Organizer5 from '/src/assets/images/event-az/organizer-5.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Organizer6 from '/src/assets/images/event-az/organizer-6.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';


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
      <title>WeShre - Event from A to Z</title>
      <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
      <meta property="og:title" content="Discover WeShre : Your events from A to Z" />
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
            <div className="s-AtoZ__content">
              <h4 className='max-w-[380px]'>Access the event creation tool via the create button</h4>
              <p>Ready to bring your next experience to life?</p>
              <p>Access our event creation tool anytime by clicking the “+” icon in the menu bar on the left. Whether you're organizing a private gathering, a public festival, or a professional workshop, our intuitive interface makes it easy to design, publish, and share your event — all in one place.</p>
              <p>From customizing your event page to managing attendees, you’re in control every step of the way.</p>
              <p>Start creating now — your next great event begins here.</p>
            </div>
            </>
          )}

          {currentIndex === 1 && (
            <>
              <div className="s-AtoZ__content">
                <h4>Define the event type and page </h4>
                <p>Every great event starts with the essentials. In the first step of the WeShre creation tool, you’ll define the key details that set the foundation: the name, date, time, and location of your event. You’ll also start shaping its visual identity by customizing the event page —&nbsp;from cover image to layout and style.
This step is all about setting the tone and giving your audience a clear and engaging first impression. Whether it’s a private gathering, a large festival, or a professional meetup, your event begins here —&nbsp;with the details that bring it to life.</p>
              </div>
            </>
          )}

          {currentIndex === 2 && (
            <>
            <div className="s-AtoZ__content">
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
                      <div className='s-AtoZ__text'>
                        <p>With WeShre, you can create any type of ticket for your event — from free registrations to exclusive VIP access.</p>
                        <p>Easily define and manage every detail&nbsp;:</p>
                        <p>Set your prices, sales dates, quantities, and cancellation policies all in one intuitive interface. Whether you’re organizing a concert, a workshop, or a private gathering, WeShre gives you the tools to tailor your ticketing experience to your needs.
                        You stay in control — your event, your rules.</p>
                      </div>
                    </>
                  )}
                  {currentTab === 1 && (
                    <>
                    <div className="s-AtoZ__text">
                      <p>Go beyond basic entry — with WeShre, organizers can offer optional add-ons directly linked to tickets.</p>
                      <p>Whether it's merchandise, meals, backstage access, or workshop materials, you can create tailored extras to boost value and improve your guests' experience. Set individual pricing, control availability, and manage everything from a single, streamlined dashboard.</p>
                      <p>Give your attendees more — and unlock new revenue opportunities with every ticket.</p>
                    </div>

                    </>
                  )}
                  {currentTab === 2 && (
                    <>
                    <div className="s-AtoZ__text">
                      <p>With WeShre, you’re in charge of your event’s visibility.</p>
                      <p>Easily manage who can view or purchase each ticket by limiting access to specific community groups, custom user lists, or making certain options private and invite-only.</p>
                      <p>Perfect for managing early bird sales, exclusive experiences, or member-only access —&nbsp;all without the hassle.</p>
                    </div>
                    </>
                  )}
              </div>
            </div>
            </>
          )}
          {currentIndex === 3 && (            
            <>
            <div className="s-AtoZ__content">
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
                    <div className="s-AtoZ__text">
                      <p>On WeShre, you control how your event appears to the world.</p>
                      <p>Choose between public, private, or restricted visibility depending on your audience and goals.<br></br>
                        In public mode, your event is fully discoverable on the platform — it can appear in searches, recommendations, and the homepage feed, helping you reach new attendees and grow your community.<br></br>
                        Prefer a more controlled experience? You can make your event accessible only to select users, community groups, or via direct invitation.</p>
                    </div>
                    </>
                  )}
                  {currentTab === 1 && (
                    <>
                    <div className="s-AtoZ__text">
                      <p>With WeShre’s private mode, your event stays off the public radar — invisible in search, recommendations, and feeds.</p>
                      <p>Perfect for internal gatherings, exclusive launches, or VIP-only experiences, private events are accessible only via direct invitation or a unique link. You choose exactly who gets access, ensuring full control and confidentiality.</p>
                      <p>Whether you're planning something personal or premium, private mode puts you in charge of visibility.</p>
                    </div>
                    </>
                  )}
                  {currentTab === 2 && (
                    <>
                    <div className="s-AtoZ__text">
                      <p>With WeShre’s custom mode, you can fine-tune exactly who can see and join your event.</p>
                      <p>Limit access to specific community groups, membership tiers, or a personalized guest list — ideal for managing events that are exclusive but not entirely private.</p>
                      <p>
Whether you're rewarding loyal members, hosting a community-only meetup, or curating a guest experience, custom mode gives you the flexibility to target the right audience with precision.</p>
                    </div>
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
            Chat
          </button>
          <button onClick={() => changeCurrentParticipantTab(2)}className={`feature-btn ${currentParticipantTab === 2 ? 'active' : ''}`}>
            Guest List
          </button>
          <button onClick={() => changeCurrentParticipantTab(3)} className={`feature-btn ${currentParticipantTab === 3 ? 'active' : ''}`}>
            Shared Album
          </button>
          <button onClick={() => changeCurrentParticipantTab(4)} className={`feature-btn ${currentParticipantTab === 4 ? 'active' : ''}`}>
            Carpool
          </button>
          <button onClick={() => changeCurrentParticipantTab(5)}className={`feature-btn ${currentParticipantTab === 5 ? 'active' : ''}`}>
            Marketplace
          </button>
          <button onClick={() => changeCurrentParticipantTab(6)}className={`feature-btn ${currentParticipantTab === 6 ? 'active' : ''}`}>
            Plugins
          </button>
        </div>

        <div className="tabulations__content !max-w-[1000px] mx-auto xl:pt-40 mb-60 sm:mb-80 lg:mb-120">
          
            {currentParticipantTab === 0 && (
              <>
                <div className="text">
                  <p>Skip the hassle and enjoy a smooth event experience with WeShre.</p>
                  <p>Discover events, reserve your spot, and access your ticket instantly — all in one app.</p>
                  <ul>
                    <li><span>✔</span> Instant Ticket Access</li>
                    <li><span>✔</span> Smooth Check-In</li>
                    <li><span>✔</span> All Your Events in One Place</li>
                  </ul>
                  <p>Join the experience. WeShre makes it easy</p>
                </div>
                <figure><img srcSet={Participant0} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

            {currentParticipantTab === 1 && (
              <>
                <div className="text">
                  <p>Connect instantly with the event community — right inside WeShre.</p>
                  <p>Ask questions, share thoughts, and stay updated with live announcements. Whether you're looking for tips, meeting others, or getting info, the event chat keeps you in the loop.</p>
                  <ul>
                    <li><span>✔</span> Real-Time Conversation</li>
                    <li><span>✔</span> Connect with Other Attendees</li>
                    <li><span>✔</span> Get Instant Updates from Organizers</li>
                  </ul>
                  <p>Join the chat. Be part of the experience.</p>
                </div>
                <figure><img srcSet={Participant1} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

            {currentParticipantTab === 2 && (
              <>
                <div className="text">
                  <p>The guest list lets you explore other attendees, find familiar faces, and even start conversations before you arrive. </p>
                  <p>Make connections, not just memories.</p>
                  <ul>
                    <li><span>✔</span> Discover Who’s Attending</li>
                    <li><span>✔</span> Connect with Like-Minded Guests</li>
                    <li><span>✔</span> Break the Ice Before the Event Starts</li>
                  </ul>
                  <p>Be part of the crowd. WeShre makes it social.</p>
                </div>
                <figure><img srcSet={Participant2} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

            {currentParticipantTab === 3 && (
              <>
                <div className="text">
                  <p>Relive the best moments — and share your own — with WeShre’s event album.</p>
                  <p>Post your favorite photos, browse what others shared, and keep the vibe alive with likes and comments in the event feed. It’s your shared story, in one place.</p>
                  <ul>
                    <li><span>✔</span> Post Photos to the Shared Album</li>
                    <li><span>✔</span> Like & Comment on Memories</li>
                    <li><span>✔</span> Stay Connected After the Event</li>
                  </ul>
                  <p>Capture the moment. WeShre makes it unforgettable.</p>
                </div>
                <figure><img srcSet={Participant3} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

            {currentParticipantTab === 4 && (
              <>
                <div className="text">
                  <p>Go together, save costs, and meet people with WeShre Carpool.</p>
                  <p>Offer a ride or join another participant’s car directly through the event page. It’s simple, social, and sustainable.</p>
                  <ul>
                    <li><span>✔</span> Offer or Join a Ride Easily</li>
                    <li><span>✔</span> See Who You’ll Be Traveling With</li>
                    <li><span>✔</span> Save Money & Reduce Your Carbon Footprint</li>
                  </ul>
                  <p>Share the road. WeShre makes getting there part of the fun.</p>
                </div>
                <figure><img srcSet={Participant4} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

            {currentParticipantTab === 5 && (
              <>
                <div className="text">
                  <p>With our event marketplace, you can browse and purchase everything you need before or during the event. No more waiting at the bar or food stands — just tap, order, and enjoy.</p>
                  <ul>
                    <li><span>✔</span> Order food and drinks directly from the event page</li>
                    <li><span>✔</span> Pick up at your convenience or get it delivered to your spot</li>
                    <li><span>✔</span> Enjoy a smooth, cashless experience from start to finish</li>
                  </ul>
                  <p>Less waiting, more enjoying — WeShre makes every moment count.</p>
                </div>
                <figure><img srcSet={Participant5} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

            {currentParticipantTab === 6 && (
              <>
                <div className="text">
                  <p>Depending on the plugins activated by the organizer, you'll find a variety of features integrated directly into the event feed. This dynamic setup ensures a smooth and engaging experience, allowing you to interact with the event's offerings effor</p>
                </div>
                <figure><img srcSet={Participant6} alt="Phone with an example of the screen" /></figure>    
              </>
            )}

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

        <div className="tabulations__content !max-w-[1000px] mx-auto xl:pt-40 mb-60 sm:mb-80 lg:mb-120">

            {currentOrganizerTab === 0 && (
              <>
                <div className="text">
                  <p>Simplify check-ins and stay in control with WeShre’s Scan feature.</p>
                  <p>Easily scan tickets at the door, track attendance in real time, and keep your event flowing smoothly — all from your phone.</p>
                  <ul>
                    <li><span>✔</span> Fast & Reliable Ticket Scanning</li>
                    <li><span>✔</span> Real-Time Attendance Tracking</li>
                    <li><span>✔</span> Seamless Entry Management</li>
                  </ul>
                  <p>Host with confidence. WeShre makes check-in effortless</p>
                </div>
                <figure><img srcSet={Organizer0} alt="Phone with an example of the screen" /></figure>
              </>
            )}
            {currentOrganizerTab === 1 && (
              <>
                <div className="text">
                  <p>Engage your audience before, during, and after your event with WeShre Chat.</p>
                  <p>Answer questions, post real-time announcements, and foster a sense of community — all from a single chat space linked to your event.</p>
                  <ul>
                    <li><span>✔</span> Direct Communication with Attendees</li>
                    <li><span>✔</span> Share Updates, Media & Links Instantly</li>
                    <li><span>✔</span> Build Engagement & Manage Questions Seamlessly</li>
                  </ul>
                  <p>Start the conversation. WeShre helps you stay connected.</p>
                </div>
                <figure><img srcSet={Organizer1} alt="Phone with an example of the screen" /></figure>
              </>
            )}
            {currentOrganizerTab === 2 && (
              <>
                <div className="text">
                  <p>View every guest in real time — including ticket type, scan status, and check-in history.</p>
                  <p>Stay organized and in control from the first ticket to the final entry.</p>
                  <ul>
                    <li><span>✔</span> See Who’s Coming & Their Ticket Type</li>
                    <li><span>✔</span> Monitor Check-Ins with Scan Status</li>
                    <li><span>✔</span> Real-Time Guest Management</li>
                  </ul>
                  <p>Manage with ease. WeShre keeps your guest list smart and streamlined.</p>
                </div>
                <figure><img srcSet={Organizer2} alt="Phone with an example of the screen" /></figure>
              </>
            )}
            {currentOrganizerTab === 3 && (
              <>
                <div className="text">
                  <p>Turn your event into a lasting story with WeShre’s shared feed.</p>
                  <p>Give your participants a space to post, react, and engage through a dynamic photo album — all visible in your event's feed. Build buzz, showcase moments, and boost post-event interaction.</p>
                  <ul>
                    <li><span>✔</span> Shared Photo Album for All Attendees</li>
                    <li><span>✔</span> Engage with Likes & Comments</li>
                    <li><span>✔</span> Keep the Community Active Post-Event</li>
                  </ul>
                  <p>Create memories that live on. WeShre keeps your event alive beyond the day.</p>
                </div>
                <figure><img srcSet={Organizer3} alt="Phone with an example of the screen" /></figure>
              </>
            )}
            {currentOrganizerTab === 4 && (
              <>
                <div className="text">
                  <p>Stay on top of everything with WeShre’s Event Overview.</p>
                  <p>Track ticket sales, participant numbers, earnings, and expenses — all in one clean, real-time dashboard. Whether you're planning or wrapping up, you have full visibility.</p>
                  <ul>
                    <li><span>✔</span> Live Ticket Sales & Revenue Tracking</li>
                    <li><span>✔</span> View Guest List & Attendance Stats</li>
                    <li><span>✔</span> Add Expenses & Monitor Profitability</li>
                  </ul>
                  <p>Plan smart. Manage better. WeShre gives you full control.</p>
                </div>
                <figure><img srcSet={Organizer4} alt="Phone with an example of the screen" /></figure>
              </>
            )}
            {currentOrganizerTab === 5 && (
              <>
                <div className="text">
                  <p>With the integrated marketplace, you can offer items for sale before and during your event — and manage every order in real time, all from your organizer dashboard.</p>
                  <ul>
                    <li><span>✔</span> List drinks, food, merch, and more in just a few clicks</li>
                    <li><span>✔</span> Track and fulfill orders live during the event</li>
                    <li><span>✔</span> Reduce lines and improve the guest experience</li>
                  </ul>
                  <p>Boost your revenue and stay in control — WeShre turns every sale into a smooth, connected moment.</p>
                </div>
                <figure><img srcSet={Organizer5} alt="Phone with an example of the screen" /></figure>
              </>
            )}
            {currentOrganizerTab === 6 && (
              <>
                <div className="text">
                  <p>Easily activate the plugins you need to enrich your event experience. Whether it’s polls, forms, media sharing, or more, everything you enable will appear directly in your event feed—giving participants a seamless, interactive journey while keeping you in full control.</p>
                </div>
                <figure><img srcSet={Organizer6} alt="Phone with an example of the screen" /></figure>
              </>
            )}


         </div>   

      </section>

      <Contact />

    </main>
    </>
  );
}