"use client";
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


const TechSlider = () => {
  const customImages = [
    { id: 1, src: "/electronic_product_icons/bannerSlider1.png", alt: "Mountain Landscape" },
    { id: 2, src: "/electronic_product_icons/bannerSlider4.png", alt: "Ocean View" },
    { id: 3, src: "/electronic_product_icons/sideBanner1.png", alt: "Forest Path" },
    { id: 4, src: "/electronic_product_icons/sideBanner2.png", alt: "Desert Sunset" },
  ];
  return (
    <div className="container-ecommerce my-10 mx-auto lg:h-[505px]  flex flex-col lg:flex-row gap-5 items-start ">
      <div className={`relative lg:w-[70%] w-full border rounded-md overflow-hidden `}>
        <>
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
            className="mySwiper lg:h-[505px] md:h-[400px] h-[300px]  w-full"
          >


            {customImages.map((slide, index) => (
              <SwiperSlide key={slide.id} className='hidden md:flex transition-transform duration-505 ease-in-out'>
                <Image
                  width={800}
                  height={505}
                  priority
                  src={slide.src}
                  alt={slide.alt}
                  className="lg:h-[505px] md:h-[400px] h-[300px] w-full object-cover"
                />
              </SwiperSlide>
            ))}
            {/* {customImages.map((slide, index) => (
              <SwiperSlide key={slide.id} className='flex md:hidden transition-transform duration-505 ease-in-out'>
                <Image
                  width={300}
                  height={300}
                  priority
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))} */}



          </Swiper>
        </>
      </div>

      {/* Side Banner */}
      <div className="lg:w-[30%]  w-full lg:h-[505px] mx-auto flex lg:flex-col flex-row 
      
      items-start gap-5">
        <div className="w-full rounded-md ">
          <Image
            src="/electronic_product_icons/bannerSlider5.png"
            alt="Image 1"
            width={300}
            height={250}
            className="w-full lg:h-[240px]  object-cover aspect-[4/3] rounded-md"

          />
        </div>
        <div className="w-full  rounded-md   ">
          <Image
            src="/electronic_product_icons/bannerSlider6.png"
            alt="Image 2"
            width={300}
            height={250}
            className="w-full lg:h-[240px]  object-cover aspect-[4/3] rounded-md"

          />
        </div>

      </div>
    </div>
  );
};




export default TechSlider;
