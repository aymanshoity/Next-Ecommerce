"use client";
import React, { useCallback, useState } from "react";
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
  const sliderImages = [item.image, item.hoveredImage];

  const prevSlider = () => {
    setCurrentSlider((prev) =>
      prev === 0 ? sliderImages.length - 1 : prev - 1
    );
  };

  const nextSlider = useCallback(() => {
    setCurrentSlider((prev) =>
      prev === sliderImages.length - 1 ? 0 : prev + 1
    );
  }, [sliderImages.length]);

  return (
    <div className="relative mx-auto w-full max-w-[800px]">
      {/* Left Arrow */}
      <Button
        variant="ghost"
        onClick={prevSlider}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white  p-2  shadow-md"
      >
        <ChevronLeft className="text-black/50" />
      </Button>

      {/* Right Arrow */}
      <Button
        variant="ghost"
        onClick={nextSlider}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2  shadow-md"
      >
        <ChevronRight className="text-black/50" />
      </Button>

       {/* Image Container */}
       <div className="overflow-hidden border rounded-lg aspect-[2/3]">
        <div
          className="flex w-full h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlider * 100}%)` }}
        >
          {sliderImages.map((slide, index) => (
            <div
              key={index}
              className="relative w-full flex-shrink-0 aspect-[2/3]"
            >
              <Image
                src={slide}
                alt={`Slider - ${index + 1}`}
                fill
                loading="lazy"
                className="object-cover transition duration-500 ease-in-out hover:scale-105 hover:opacity-80"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;
