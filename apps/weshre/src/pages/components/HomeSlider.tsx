import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import Slider1 from '/src/assets/images/slider-1.png?w=250;385;&format=webp&quality=90&as=srcset&imagetools';
import Slider2 from '/src/assets/images/slider-2.png?w=250;385;&format=webp&quality=90&as=srcset&imagetools';
import Slider3 from '/src/assets/images/slider-3.png?w=250;385;&format=webp&quality=90&as=srcset&imagetools';
import Slider4 from '/src/assets/images/slider-4.png?w=250;385;&format=webp&quality=90&as=srcset&imagetools';

const slides = [
  { img: Slider1, text: 'All-in-one tool for all types of events' },
  { img: Slider2, text: 'Dedicated profiles depending on your needs' },
  { img: Slider3, text: 'Create your customized space in WeShre' },
  { img: Slider4, text: 'Easily manage your team members and staff' },
];

export default function HomeSlider() {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{
        delay: 3000,  
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      spaceBetween={80}
      slidesPerView={1}
      breakpoints={{
        500: {
          slidesPerView: 2,
        },
        700: {
          slidesPerView: 3,
        },
        1100: {
          slidesPerView: 4,
        },
      }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
      centeredSlides={false}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="s-horizontal__slide">
            <figure className="s-horizontal__figure">
              <img srcSet={slide.img} alt="" role="presentation" />
            </figure>
            <p className="s-horizontal__text">{slide.text}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}