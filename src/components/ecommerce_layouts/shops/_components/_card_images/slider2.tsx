"use client";
import React, { useCallback, useState } from "react";
import Image from "next/image"; // Import Next.js Image component
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
interface ImageData {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
  key: string;
  is_cover: boolean;
}

type ProductImage = {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
  key: string;
  is_cover: boolean;
};

type Variation = {
  id: number;
  title: string;
  price: number;
  sku: string;
};

type ProductProps = {
  item: {
    id: number;
    title: string;
    selling_price: number;
    images: ProductImage[];
    variations: Variation[];
    vat?: number;
    discount?: number;
    has_variation?: boolean;
  }
}

function ImageSlider({ item }: ProductProps) {
  const [currentSlider, setCurrentSlider] = useState(0);
  const [arrowOpacity, setArrowOpacity] = useState(0);
  // const sliderImages = ['/product_image/electronic.png', '/product_image/bag.png'];

  const prevSlider = () => {
    setCurrentSlider((prev) =>
      prev === 0 ? item.images.length - 1 : prev - 1
    );
  };

  const nextSlider = useCallback(() => {
    setCurrentSlider((prev) =>
      prev === item.images.length - 1 ? 0 : prev + 1
    );
  }, [item.images.length]);

  return (
    <div className="relative mx-auto w-full max-w-[800px]">
      {/* Left Arrow */}
      <Button onMouseEnter={()=>setArrowOpacity(100)} onMouseLeave={()=>setArrowOpacity(0)}
        variant="ghost"
        onClick={prevSlider}
        style={{ opacity: arrowOpacity }}
        className={`absolute left-2 top-1/2 -translate-y-1/2 z-20   p-2 bg-white  transition-opacity duration-300`}
      >
        <ChevronLeft className="text-black/50 " />
      </Button>

      {/* Right Arrow */}
      <Button onMouseEnter={()=>setArrowOpacity(100)} onMouseLeave={()=>setArrowOpacity(0)}
        variant="ghost"
        onClick={nextSlider}
        style={{ opacity: arrowOpacity }}
        className={`absolute right-2 top-1/2 -translate-y-1/2 z-20  p-2  bg-white cursor-pointer  transition-opacity duration-300`}
      >
        <ChevronRight className="text-black/50 " />
      </Button>

       {/* Image Container */}
       <Link href={`/product/${item.id}`}> 
       <div onMouseEnter={()=>setArrowOpacity(100)} onMouseLeave={()=>setArrowOpacity(0)} className="overflow-hidden border  aspect-[2/3]">
        <div
          className="flex w-full h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlider * 100}%)` }}
        >
          {item && item?.images.map((slide: ImageData, index: number) => {
            return (
              <div
                key={index}
                className="relative w-full flex-shrink-0 aspect-[3/4]"
              >
                <Image
                  src={slide?.image}
                  alt={`Slider - ${index + 1}`}
                  fill
                  loading="lazy"
                  className="object-cover transition duration-500 ease-in-out hover:scale-105 hover:opacity-80"
              />
            </div>
          )})}
        </div>
      </div>
      </Link>
    </div>
  );
}

export default ImageSlider;
