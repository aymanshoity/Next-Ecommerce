"use client"
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// import './styles.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';

type Props = {}


const BannerSlider = () => {
  const customImages = [
    { id: 1, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-2-copy.jpg', alt: 'Mountain Landscape' },
    { id: 2, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-4-copy.jpg', alt: 'Ocean View' },
    { id: 3, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-1-copy.jpg', alt: 'Forest Path' },
    { id: 4, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-3-copy.jpg', alt: 'Desert Sunset' }
  ];
  const customMobileImages = [
    {
      id: 1,
      src: 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg',
      alt: 'Bag',
    },
    {
      id: 2,
      src: 'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg',
      alt: 'Model',
    },
    {
      id: 3,
      src: 'https://shordindu.com.bd/wp-content/uploads/2024/02/DSC04948-S-copy-1-600x600.jpg',
      alt: 'Baggy',
    },
    {
      id: 4,
      src: 'https://shordindu.com.bd/wp-content/uploads/2025/05/DSC04873-Edit-600x600.jpg',
      alt: 'Electronics',
    },
    {
      id: 5,
      src: 'https://shordindu.com.bd/wp-content/uploads/2024/03/DSC05251-copy-600x600.jpg',
      alt: 'Clothe',
    },
    {
      id: 6,
      src: 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07830-copy-600x600.jpg',
      alt: 'Clothe',
    },
  ];

  return (
      
             <div className='-mx-[5.5%] '>
              <Swiper
               spaceBetween={30}
               centeredSlides={true}
               autoplay={{
                 delay: 4000,
                 disableOnInteraction: false,
       
               }}
               pagination={{
                 clickable: true,
               }}
               navigation={false}
               modules={[Autoplay, Pagination]}
               className="mySwiper "
             >
       
               
                 {customImages.map((slide, index) => (
                   <SwiperSlide className='' key={slide.id}>
                     <Image
                       src={slide.src}
                       alt={slide.alt}
                       width={1000}
                       height={500}
                       className="w-full h-auto object-cover "
                     />
                   </SwiperSlide>
                 ))}
       
             
       
             </Swiper>
             </div>
     
  );
};

export default BannerSlider;