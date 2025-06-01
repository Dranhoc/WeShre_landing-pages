import { Helmet } from 'react-helmet-async'
import { ReactSVG } from 'react-svg';
import Contact from '@/pages/components/contact/Contact'

import Phone1 from '/src/assets/images/customized-space/phone-1.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import Phone2 from '/src/assets/images/customized-space/phone-2.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';
import DoublePhone from '/src/assets/images/customized-space/double-phone.png?w=200;300;&format=webp&quality=90&as=srcset&imagetools';
import CustomDesign from '/src/assets/images/customized-space/design.png?w=180;250;&format=webp&quality=90&as=srcset&imagetools';

import Event1 from '/src/assets/images/customized-space/event-1.png?w=180;300;450;&format=webp&quality=90&as=srcset&imagetools';
import Event2 from '/src/assets/images/customized-space/event-2.png?w=180;300;450;&format=webp&quality=90&as=srcset&imagetools';

import Calendar from '/src/assets/images/customized-space/calendar.png?w=250;450;600;&format=webp&quality=90&as=srcset&imagetools';


export default function CustomizedSpace(){

  return(
    <>
      <Helmet>
        <title>WeShre - Customized space</title>
        <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
        <meta property="og:title" content="Discover WeShre : Customized space" />
      </Helmet>

      <main className="m-customized-space">

        <section className='s-customized-space'>
          <h1 className='title-small mb-40 md:mb-60 lg:mb-80'>Customized space</h1>
          <h2 className='mb-80 md:mb-120 lg:mb-150'>Open your events to the world or gather your community around amazing events? No need to choose with WeShre you can do both</h2>
        </section>
          
          <section className="s-compare">
            <div className='s-compare__wrapper'>
              <div className="content content--1">
                <h3 className='title'>WeShre General Space</h3>
                <div className='s-compare__picture'>
                  <figure><img srcSet={Phone1} alt="Phone with the screen of WeShre general space" /></figure>
                  <p>A dedicated space to share your events to the rest of the world or find events organized by other users. We are already 11.500 in Belgium!</p>
                </div>
              </div>
            
              <div className="content content--2">
                <h3 className='title'>Your Customized Space</h3>
                <div className='s-compare__picture'>
                  <figure><img srcSet={Phone2} alt="Phone with the screen of WeShre customized space" /></figure>
                  <p>Better connect with your community in real life by customizing your community space to share and find events with fellow members. You have full control of all aspects.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="decor-radius"></div>

          <section className="s-control">
            <h3>Control all aspects of your community as if it was your own app! </h3>

            <div className="s-control__content">

              <div className="item order-1">
                <h4 className='sm:flex gap-20 items-center col-span-2 mb-15 sm:mb-0'><ReactSVG src="/svg/customized-space/key.svg"/>  Manage access and authorisation</h4>
                <p>Define how users can join your community&nbsp;: Open access, ask to join, pay a membership or connect to your user database. You can create various role with different authorisations to attribute to your members.</p>
              </div>

              <div className="item order-3 lg:order-2">
                <h4 className='sm:flex gap-20 items-center col-span-2 mb-15 sm:mb-0 '><ReactSVG src="/svg/customized-space/design.svg"/> Define your design</h4>
                <p>Your community in WeShre is like having your own platform. Choose the colors, add your logo to offer your members an immersive experience</p>
                <figure>
                  <img srcSet={CustomDesign} alt="Example of color customization" />
                </figure>
              </div>

              <div className="item order-2 lg:order-3">    
                <h4 className='sm:flex gap-20 items-center col-span-2 mb-15 sm:mb-0 '><ReactSVG src="/svg/customized-space/community.svg"/> Manage access and authorisation</h4>
                <p>Control who can publish events, publish news or create chats and groups in your community</p>
              </div>

      

            </div>

          </section>

          <section className='s-communities'>

            <div className="s-communities__sub">
              <h3>Create sub-communities and groups</h3>
              <div className="lg:flex items-center mb-60 md:mb-80 lg:mb-120 gap-60 lg:gap-120">
                <div className='lg:w-[40%]'>
                  <figure className='max-w-[374px] mx-auto'>
                    <img className="max-w-full" srcSet={DoublePhone} alt="" role="presentation" />
                  </figure>
                </div>
                <p className='mt-40 lg:mt-0 lg:w-[60%] max-w-[1000px] text-14 md:text-16 lg:text-20 font-medium'>With WeShre, you have the power to build vibrant communities and organize them however you see fit. Create your own community, then easily set up sub-communities and groups within it to bring together people with shared interests, goals, or passions. Whether you're looking to foster deep discussions, collaborate on projects, or just hang out, WeShre’s flexible structure makes it simple to tailor your space. With the ability to create and organize everything in one place, WeShre helps you unlock endless possibilities for connection, collaboration, and growth, all while building a truly personalized experience.</p>
              </div>
            </div>

            <div className="s-communities__calendar">
              <h3>One magic  button to give you access to all the community’s events</h3>

              <button className='magic-button'>
                <ReactSVG src="/svg/customized-space/magic-button.svg"/>
              </button>

              <div className="flex flex-col lg:flex-row mb-60 md:mb-80 lg:mb-120 lg:gap-120 w-full">

                <figure className="lg:w-[40%] items-start max-w-[500px] lg:max-w-full order-2 lg:order-1">
                  <img className="max-w-full" srcSet={Calendar} alt="WeShre Calendar" />
                </figure>

                <div className='lg:w-[60%] order-1 lg:order-2 mb-60'>
                  <div className="flex w-full justify-between">
                    <figure className='w-1/2'><img srcSet={Event1} alt="" role="presentation"/></figure>
                    <figure className='w-1/2'><img srcSet={Event2} alt="" role="presentation"/></figure>
                  </div>
                  <p className='mt-40  lg:text-20 text-14 md:text-16'>Never miss an event with WeShre’s community calendar! Access it easily through the WeShre button in the menu and stay up-to-date with all the exciting events, meetups, and activities happening in your community. Whether it’s a workshop, hangout, or special gathering, the calendar keeps you in the loop so you can join and connect whenever you want. Simply click the WeShre button and dive into your next adventure!</p>
                </div>

              </div>             
            </div>

          </section>
        
        <Contact />
      </main>
    </>
  );
}