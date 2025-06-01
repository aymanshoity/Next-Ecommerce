"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";

export const ClientsDiary: React.FC = () => {
   const [currentIndex, setCurrentIndex] = useState(0);
   const [isHovered, setIsHovered] = useState(false);

   const handlePrev = () => {
      setCurrentIndex((prevIndex) =>
         prevIndex === 0 ? slides.length - 1 : prevIndex - 1
      );
   };

   const handleNext = () => {
      setCurrentIndex((prevIndex) =>
         prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
   };

   return (
      <div className="w-[85%] mx-auto mt-20">
           <h1 className='my-5 text-2xl font-semibold'>What Our Client&apos;s Say....</h1>
         <Separator className="my-4 bg-black" />
         <div className=" w-full lg:h-[500px] py-10 flex lg:flex-row flex-col justify-center gap-10 lg:gap-0 lg:justify-between">
            {/* Blurry Black Backdrop */}

            <div className="flex-1 flex flex-col justify-between gap-5 lg:gap-0">
               <div className=" relative lg:w-2/3 w-full lg:h-[350px] h-[450px] border  rounded-[30px] shadow-xl overflow-hidden flex flex-col items-center justify-center "
               >
                  {slides.map((slide, index) => (
                     <div
                        key={slide.id}
                        className={`absolute  inset-0 border transition-opacity  duration-1000 ${index === currentIndex ? "opacity-100" : "opacity-0"
                           }`}

                     >
                        <div className=' m-10 '>
                           <div className="flex flex-row items-center lg:gap-5 gap-3 mb-3">
                              <Avatar>
                                 <AvatarImage src="https://github.com/shadcn.png" />
                                 <AvatarFallback>CN</AvatarFallback>
                              </Avatar>
                              <h2 className=" lg:text-2xl text-xl font-bold">{slide?.title}</h2>
                           </div>
                           <div className="overflow-auto">
                              <p className="text-justify ">{slide?.text}</p>
                           </div>
                        </div>
                     </div>
                  ))}

                  {/* Pagination Dots */}

               </div>
               <div className="  w-full flex  space-x-2">
                  {slides.map((_, index) => (
                     <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full cursor-pointer ${index === currentIndex ? "bg-primary" : "bg-[#9e9e9e]"
                           }`}
                        aria-label={`Go to slide ${index + 1}`} // Improves screen reader accessibility
                     />
                  ))}
               </div>
            </div>


            <div className="flex flex-col lg:justify-end items-end">
               {/* Navigation Buttons */}

               <div>
                  <button
                     onClick={handlePrev}
                     className={` text-white cursor-pointer bg-black w-10 h-10 rounded-full transition-all duration-300 mr-4 `}
                  >
                     <ArrowLeft className="m-auto" />
                  </button>
                  <button
                     onClick={handleNext}
                     className={`text-white cursor-pointer bg-black w-10 h-10  rounded-full transition-all duration-300 `}
                  >
                       <ArrowRight className="m-auto" />
                  </button>
               </div>
            </div>
         </div>
      </div>


   );
};

export const slides = [
  {
    id: 1,
    avatar: "/women-black.png",
    title: "Ayesha Rahman",
    text: "From the moment I placed my order, I was impressed by the seamless shopping experience. The website was easy to navigate, and I found the perfect dress for my cousin's wedding. When the package arrived, I was blown away by the elegant packaging and the handwritten thank-you note. The dress itself exceeded my expectations—the fabric was luxurious, the stitching flawless, and the fit was absolutely perfect. I received so many compliments at the event! I truly appreciate the attention to detail and the excellent customer service. I will definitely be returning for my next special occasion.",
    gradient: "bg-gradient-to-br from-stone-900 from-10% via-zinc-700 via-30% to-gray-400",
  },
  {
    id: 2,
    avatar: "/women-black.png",
    title: "Nusrat Jahan",
    text: "I have shopped at many online stores, but this brand stands out for its quality and service. I ordered a dress for Eid, and it arrived much earlier than expected. The color was exactly as shown on the website, and the fabric felt so soft and comfortable against my skin. What impressed me most was the customer support—they promptly answered my queries and helped me choose the right size. Wearing the dress made me feel confident and beautiful. Thank you for making my festival extra special!",
    gradient: "bg-gradient-to-br from-zinc-900 from-10% via-gray-700 via-30% to-stone-400",
  },
  {
    id: 3,
    avatar: "/women-black.png",
    title: "Mariam Chowdhury",
    text: "Shopping from this brand was a delightful experience from start to finish. I was looking for something unique for my birthday, and the variety of designs made it hard to choose! The dress I finally picked was even more stunning in person. The fit was perfect, and the craftsmanship was evident in every detail. I also appreciated the eco-friendly packaging. I received so many compliments from friends and family, and I couldn't be happier. Highly recommended for anyone looking for stylish and high-quality dresses.",
    gradient: "bg-gradient-to-br from-gray-900 from-10% via-stone-700 via-30% to-zinc-400",
  },
  {
    id: 4,
    avatar: "/women-black.png",
    title: "Farzana Islam",
    text: "This shop has become my go-to destination for all my dress needs. The range of styles and sizes is impressive, and I always find something that suits my taste. My latest purchase was a beautiful evening gown that fit like a glove. The delivery was prompt, and the dress was carefully packaged to prevent any damage. I appreciate the regular updates on my order status and the friendly customer service. Every time I wear a dress from this brand, I feel elegant and confident. Thank you for consistently exceeding my expectations!",
    gradient: "bg-gradient-to-br from-black from-10% via-zinc-800 via-30% to-stone-500",
  },
];


