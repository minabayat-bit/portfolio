"use client"
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

const Portfolio = () => {
  return (
    <div className='flex flex-col justify-center items-center pt-20 bg-gray-200'>
        <div className='flex flex-col gap-3 justify-center items-center'>
        <h2 className='text-[16px] border border-gray-400 rounded-3xl p-2 px-4'>Portfolio</h2>
        <div className='tracking-widest text-2xl text-gray-400'>---------</div>
        <h2 className='text-xl font-bold mb-6 pt-20 text-center'>My Projects</h2>
      </div>

      <Swiper
      
      modules={[Navigation, Pagination, Scrollbar, A11y]}
      spaceBetween={50}
      slidesPerView={3}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log('slide change')}
    >
      <SwiperSlide>Slide 1</SwiperSlide>
      <SwiperSlide>Slide 2</SwiperSlide>
      <SwiperSlide>Slide 3</SwiperSlide>
      <SwiperSlide>Slide 4</SwiperSlide>
     
    </Swiper>

    </div>
  )
}

export default Portfolio
