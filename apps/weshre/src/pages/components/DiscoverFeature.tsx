import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useEffect, useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';

import Feature1a from '/src/assets/images/feature-1a.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';
import Feature1b from '/src/assets/images/feature-1b.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';
import Feature2a from '/src/assets/images/feature-2a.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';
import Feature2b from '/src/assets/images/feature-2b.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';
import Feature3 from '/src/assets/images/feature-3.png?w=250;350;&format=webp&quality=90&as=srcset&imagetools';


const features = [
  {
    subtitle : "Discover and connect through amazing events near you",
    img : Feature1a,
    imgb : Feature1b,
    title:'Easily discover amazing events based on what you like', 
    titleb:'Like, comments and interact around events ', 
    text:'WeShre is your go-to for discovering and connecting through events that match your vibe. Your homepage is curated with experiences happening nearby and tailored to what you love. Want something specific? Search by location and filter by date, type, or interest. Follow friends and inspiring users to see what they’re up to - your next great experience is just a scroll away.',
    textb :'WeShre is designed for connection and creative energy. Like events to show support, tag friends to plan your next outing, and tap ‘Interested’ to stay in the know. Whether it’s a pop-up, gallery night, underground gig, or community collab—you’re not just attending, you’re part of the culture.'
  },
  {
    subtitle : "Simple, reliable, private messaging to connect with friends, family and groups",
    img : Feature2a, 
    imgb : Feature2b, 
    title:'Easily chat with friends & organisers', 
    titleb:'Create groups to chat and share events', 
    text:'With WeShre, staying connected is effortless. Chat directly with friends, event organizers, and other attendees—all in one place. From private messages to event-specific chats, community threads, and group conversations, everything lives in the dedicated chat hub. It’s your go-to space for real-time connection, updates, and unforgettable moments',
    textb :'Get your friends, family, uni group, or organization together in just a few clicks! With WeShre, you can easily create groups for any event, share exclusive invites, and manage members all in one place. It’s the perfect way to stay organized, connected, and ready for every good time.'
  },
  {
    img : Feature3, 
    subtitle : "Follow, connect, and explore events with friends, creators, and your community.",
    title:'Easily connect with friends and follow your favourite organizers', 
    text:"WeShre is more than just events – it’s about staying connected to the people and organizers who inspire you. Follow your friends and favorite creators to see the events they're attending, hosting, or loving. Your feed evolves with your social circle, keeping you in the loop and helping you discover new experiences through the people you trust. Whether you're planning ahead or looking for something spontaneous, WeShre brings your community closer—one event at a time."
  }
]

export default function DiscoverFeature({ index }: { index: number }) {

  function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);

    listener();
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}
const isLg = useMediaQuery('(min-width: 1024px)');

  return (
    <>
    {index === 0 && (
      <div className='s-discover__tab'>
      <p className='subtitle'>{features[0].subtitle}</p>
      <div className={isLg ? '' : 'swiper-buttons'}>
        <div className="swiper-button-prev swiper-button-prev--feature-0"></div>
        <div className="swiper-button-next swiper-button-next--feature-0"></div>
      </div>
      <Swiper spaceBetween={80}
              slidesPerView={1}
              centeredSlides={true}
              navigation={{
                nextEl: '.swiper-button-next--feature-0',
                prevEl: '.swiper-button-prev--feature-0',
              }}
              modules={[Navigation]}>

              <SwiperSlide>
                <div className="s-discover__feature ">
                  <figure><img srcSet={features[0].img} alt="" loading="lazy" /></figure>
                  <div className="s-discover__content">
                    <h4>{features[0].title}</h4>
                    <p>{features[0].text}</p>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="s-discover__feature s-discover__feature--right-image">
                  <figure><img srcSet={features[0].imgb} alt="" loading="lazy" /></figure>
                  <div className="s-discover__content">
                    <h4>{features[0].titleb}</h4>
                    <p>{features[0].textb}</p>
                  </div>
                </div>
              </SwiperSlide>

          </Swiper>
      </div>
    )}
    {index === 1 && (
      <div className='s-discover__tab'>
      <p className='subtitle'>{features[1].subtitle}</p>
      <div className={isLg ? '' : 'swiper-buttons'}>
        <div className="swiper-button-prev swiper-button-prev--feature-1"></div>
        <div className="swiper-button-next swiper-button-next--feature-1"></div>
      </div>
            <Swiper spaceBetween={80}
              slidesPerView={1}
              centeredSlides={true}
              navigation={{
                nextEl: '.swiper-button-next--feature-1',
                prevEl: '.swiper-button-prev--feature-1',
              }}
              modules={[Navigation]}>

              <SwiperSlide>
                <div className="s-discover__feature ">
                  <figure><img srcSet={features[1].img} alt="" loading="lazy" /></figure>
                  <div className="s-discover__content">
                    <h4>{features[1].title}</h4>
                    <p>{features[1].text}</p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="s-discover__feature s-discover__feature--right-image">
                  <figure><img srcSet={features[1].imgb} alt="" loading="lazy" /></figure>
                  <div className="s-discover__content">
                    <h4>{features[1].titleb}</h4>
                    <p>{features[1].textb}</p>
                  </div>
                </div>
              </SwiperSlide>
          </Swiper>
      </div>
    )}
    {index === 2 && (
      <div className='s-discover__tab lg:mb-120'>
        <p className='subtitle'>{features[2].subtitle}</p>
          <div className="s-discover__feature">
            <figure className='figure-large'><img srcSet={features[2].img} alt="" loading="lazy" /></figure>
            <div className="s-discover__content">
              <h4>{features[2].title}</h4>
              <p>{features[2].text}</p>
            </div>
          </div>
      </div>
    )}
    </>
  );
}