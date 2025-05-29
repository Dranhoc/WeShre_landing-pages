import { Helmet } from 'react-helmet-async'
import { ReactSVG } from 'react-svg';
import Contact from '@/pages/components/contact/Contact'
import { useState } from 'react';
import BGHero from '/src/assets/images/background-hero-2.png?w=250;800;1200;1600;2400&format=webp&quality=90&as=srcset&imagetools';


export default function Pricing(){

  // const [currentTab, setCurrentTab] = useState(0);

  // const changeCurrentTab = (index: number) => {
  //   setCurrentTab(index);
  // };

  return (
    <>

      <Helmet>
        <title>WeShre - Pricing</title>
        <meta name="description" content="WeShre app - The 360° social event platform : all you need in one place to find, create and manage events & communities " />
        <meta property="og:title" content="Discover WeShre : Pricing" />
      </Helmet>

      <main className="m-pricing">

        <section className='s-pricing'>
          <div className="title">
            <h1 className='title-small mb-40 md:mb-60 lg:mb-80'>Pricing</h1>
            <h2>Transparent pricing that works for you! Simple. Fair. No hidden fees.</h2>
            <span></span>
            
          </div>
        </section>
           

        <Contact />
        

      </main>
    </>
  );
}