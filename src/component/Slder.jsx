import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function Slder() {
  return (
    <Swiper
      spaceBetween={10}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
    >
      {[1, 2, 3].map((slide, index) => (
        <SwiperSlide key={index} className="flex justify-center items-center">
          <div className="flex justify-center items-center mt-16">
            <img
              src={
                slide === 1
                  ? '/roll 2.png'
                  : slide === 2
                  ? '/Property 1=Variant4.png'
                  : '/Property 1=Variant4 (1).png'
              }
              alt={`Slide ${slide}`}
              className="max-w-full h-auto"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
