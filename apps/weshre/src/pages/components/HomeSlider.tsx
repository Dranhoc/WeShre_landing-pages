import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const slides = [
  { img: '/img/slider-1.png', text: 'All-in-one tool for all types of events' },
  { img: '/img/slider-2.png', text: 'Dedicated profiles depending on your needs' },
  { img: '/img/slider-3.png', text: 'Create your customized space in WeShre' },
  { img: '/img/slider-4.png', text: 'Easily manage your team members and staff' },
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
      spaceBetween={175}
      slidesPerView={1}
      breakpoints={{
        640: {
          slidesPerView: 1,
        },
        1024: {
          slidesPerView: 2,
        },
        1280: {
          slidesPerView: 3,
        },
        1920: {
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
              <img src={slide.img} alt="" role="presentation" />
            </figure>
            <p className="s-horizontal__text">{slide.text}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}