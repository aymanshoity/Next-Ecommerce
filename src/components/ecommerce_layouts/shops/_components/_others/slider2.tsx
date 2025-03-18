"use client";
import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image"; // Import Next.js Image component
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductProps {
  item: {
    image: string;
    hoveredImage: string;
  };
}

function ImageSlider({ item }: ProductProps) {
  const [currentSlider, setCurrentSlider] = useState(0);
  // Ensure the images are properly extracted from the item prop
  const sliderImages = [item.image, item.hoveredImage];

  const prevSlider = () => {
    setCurrentSlider((currentSlider) =>
      currentSlider === 0 ? sliderImages.length - 1 : currentSlider - 1
    );
  };

  const nextSlider = useCallback(() => {
    setCurrentSlider((currentSlider) =>
      currentSlider === sliderImages.length - 1 ? 0 : currentSlider + 1
    );
  }, [sliderImages.length]);

  // useEffect(() => {
  //   const intervalId = setInterval(() => {
  //     nextSlider();
  //   }, 3000);
  //   return () => clearInterval(intervalId);
  // }, [nextSlider]);

  return (
    <div className="relative mx-auto  "
   
    >
      {/* arrow left */}
      <Button variant="ghost" onClick={prevSlider} className="cursor-pointer bg-white absolute z-10 top-1/2 flex rounded-none  items-center justify-center">
      <ChevronLeft className="text-black/50" />
      </Button>
      {/* arrow right */}
      <Button variant="ghost" onClick={nextSlider} className="cursor-pointer bg-white absolute z-10 rounded-none  right-0 top-1/2 flex items-center justify-center "> <ChevronRight className="text-black/50"/></Button>
      <div className="w-full  overflow-hidden" >
        {/* slider container */}
        <div className="max-w-[425px] mx-auto w-full flex items-center transform-gpu duration-500 ease-linear" style={{ transform: `translateX(-${currentSlider * 100}%)` }}>
          {/* sliders */}
          {sliderImages.map((slide, inx) => (
            <Image
              key={inx}
              width={600}
              height={600}
              loading="lazy"
              src={ slide}
              alt={`Slider - ${inx + 1}`}
              className="w-full md:h-[280px] h-[380px] border border-red transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80 " 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;
