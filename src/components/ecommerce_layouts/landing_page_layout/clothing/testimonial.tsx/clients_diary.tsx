"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

const slides = [
   {
      id: 1,
      avatar: "/women-black.png",
      title: "Ayesha Rahman",
      text: "From the moment I placed my order, I was impressed by the seamless shopping experience. The website was easy to navigate, and I found the perfect dress for my cousin's wedding...",
   },
   {
      id: 2,
      avatar: "/women-black.png",
      title: "Nusrat Jahan",
      text: "I have shopped at many online stores, but this brand stands out for its quality and service. I ordered a dress for Eid, and it arrived much earlier than expected...",
   },
   {
      id: 3,
      avatar: "/women-black.png",
      title: "Mariam Chowdhury",
      text: "Shopping from this brand was a delightful experience from start to finish. I was looking for something unique for my birthday, and the variety of designs made it hard to choose...",
   },
   {
      id: 4,
      avatar: "/women-black.png",
      title: "Farzana Islam",
      text: "This shop has become my go-to destination for all my dress needs. The range of styles and sizes is impressive, and I always find something that suits my taste...",
   },
   {
      id: 5,
      avatar: "/women-black.png",
      title: "Tania Hossain",
      text: "I was amazed at how quickly my order arrived. The packaging was beautiful, and the dress looked exactly like the photos. The material is top-notch and the stitching is professional...",
   },
   {
      id: 6,
      avatar: "/women-black.png",
      title: "Fariha Ahmed",
      text: "Exceptional customer support! They helped me with a size exchange without any hassle. I’ll definitely recommend this brand to my friends and family...",
   },
   {
      id: 7,
      avatar: "/women-black.png",
      title: "Rumana Kabir",
      text: "Every piece I’ve bought from here has been a hit. Great designs, fair prices, and timely delivery. What more can you ask for? I’m a loyal customer for life now...",
   },
   {
      id: 8,
      avatar: "/women-black.png",
      title: "Sadia Anwar",
      text: "The dress I ordered for Pohela Boishakh was stunning. Everyone kept asking where I bought it from. You’ve earned a fan for life. Thank you for being consistently excellent!",
   },
];


const groupSlides = (slides:any, itemsPerGroup = 2) => {
   const grouped = [];
   for (let i = 0; i < slides.length; i += itemsPerGroup) {
      grouped.push(slides.slice(i, i + itemsPerGroup));
   }
   return grouped;
};
const groupSlidesMobile = (slides:any, itemsPerGroup = 1) => {
   const grouped = [];
   for (let i = 0; i < slides.length; i += itemsPerGroup) {
      grouped.push(slides.slice(i, i + itemsPerGroup));
   }
   return grouped;
};

export const ClientsDiary: React.FC = () => {
   const groupedSlides = groupSlides(slides, 2);
   const [currentIndex, setCurrentIndex] = useState(0);

   const handlePrev = () => {
      setCurrentIndex((prevIndex) =>
         prevIndex === 0 ? groupedSlides.length - 1 : prevIndex - 1
      );
   };

   const handleNext = () => {
      setCurrentIndex((prevIndex) =>
         prevIndex === groupedSlides.length - 1 ? 0 : prevIndex + 1
      );
   };

   return (
      <div className="container-ecommerce mt-20">
         <h1 className='my-5 text-2xl md:text-left text-center font-semibold'>What Our Client&apos;s Say....</h1>
         {/* <Separator className="my-4 bg-black" /> */}
         <div className="w-full lg:h-[500px]  py-10 flex lg:flex-row flex-col justify-center gap-10 lg:gap-0 lg:justify-between">
            <div className="flex-1 flex flex-col justify-between gap-5 lg:gap-0">
               <div className="relative w-full h-[500px] md:h-[350px] overflow-hidden">
                  
                  {/* XL device */}
                  {groupedSlides.map((group, index) => (
                     <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 hidden xl:flex  xl:flex-row gap-5 px-5
                  ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
                     >
                        {group.map((slide:any) => (
                           <div key={slide.id} className="w-full lg:w-1/2 h-full p-5  rounded bg-white">

                              <div className="flex  flex-row items-center  mb-3">
                                 <Image className="z-20 shadow-sm" width={200} height={200} alt='diary' src={'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg'} />
                                 <div className="-ml-[100px] shadow-md overflow-auto border w-full h-[300px] p-8 flex flex-col justify-center">
                                    <h2 className="lg:text-2xl text-xl font-semibold ml-[100px] mb-3">{slide.title}</h2>
                                    <i className="text-justify text-sm lg:text-base ml-[100px]">" {slide.text} "</i>
                                 </div>
                              </div>

                           </div>
                        ))}
                     </div>
                  ))}
                  {/* large device */}
                  {slides.map((slide, index) => (
                     <div
                        key={index}
                        className={`absolute xl:hidden hidden inset-0 transition-opacity duration-1000 md:flex md:flex-col lg:flex-row gap-5 px-5
                  ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
                     >
                        <div className="flex  flex-row items-center  mb-3">
                                 <Image className="z-20 shadow-sm" width={200} height={200} alt='diary' src={'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg'} />
                                 <div className="-ml-[100px] shadow-md overflow-auto border w-full h-[300px] p-8 flex flex-col justify-center">
                                    <h2 className="lg:text-2xl text-xl font-semibold ml-[100px] mb-3">{slide.title}</h2>
                                    <i className="text-justify text-sm lg:text-base ml-[100px]">" {slide.text} "</i>
                                 </div>
                              </div>
                     </div>
                  ))}
                  {/* mobile */}
                  {slides.map((slide, index) => (
                     <div
                        key={index}
                        className={`absolute md:hidden inset-0 transition-opacity duration-1000 flex flex-col lg:flex-row gap-5 px-5
                  ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
                     >
                        <div className="flex  flex-col items-center  mb-3">
                           <Image className="z-20 shadow-sm" width={200} height={200} alt='diary' src={'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg'} />
                           <div className="-mt-[100px] shadow-md overflow-auto border w-full h-[350px] p-4  ">
                              <h2 className="lg:text-2xl text-xl font-semibold mt-[100px] text-center">{slide.title}</h2>
                              <i className=" text-sm  mt-[100px] text-center"> {slide.text} </i>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>

               {/* Dots */}
               <div className="w-full hidden xl:flex space-x-2 justify-center mt-4">
                  {groupedSlides.map((_, index) => (
                     <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full cursor-pointer ${index === currentIndex ? "bg-primary" : "bg-[#9e9e9e]"}`}
                        aria-label={`Go to slide ${index + 1}`}
                     />
                  ))}
               </div>
               <div className="w-full xl:hidden flex space-x-2 justify-center mt-4">
                  {slides.map((_, index) => (
                     <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full cursor-pointer ${index === currentIndex ? "bg-primary" : "bg-[#9e9e9e]"}`}
                        aria-label={`Go to slide ${index + 1}`}
                     />
                  ))}
               </div>
            </div>

            {/* Arrows */}
            {/* <div className="flex flex-col lg:justify-end items-end">
          <div>
            <button
              onClick={handlePrev}
              className="text-white cursor-pointer bg-black w-10 h-10 rounded-full transition-all duration-300 mr-4"
            >
              <ArrowLeft className="m-auto" />
            </button>
            <button
              onClick={handleNext}
              className="text-white cursor-pointer bg-black w-10 h-10 rounded-full transition-all duration-300"
            >
              <ArrowRight className="m-auto" />
            </button>
          </div>
        </div> */}
         </div>
      </div>
   );
};
