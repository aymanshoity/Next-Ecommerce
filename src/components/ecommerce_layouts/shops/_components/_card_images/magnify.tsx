"use client"
import Image from "next/image";
import React, { useState } from "react";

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
function Magnify({ item }: ProductProps) {
  //  console.log(item?.image)
  const image='/product_image/electronic.png'
   const [zoomStyle, setZoomStyle] = useState({
      display: "none",
      zoomX: "0%",
      zoomY: "0%",
    });
  
    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.currentTarget.getBoundingClientRect(); // Get element position
      const xPercent = ((event.clientX - target.left) / target.width) * 100;
      const yPercent = ((event.clientY - target.top) / target.height) * 100;
      // console.log(event.clientX,event.clientY)
      // console.log(xPercent,yPercent,target)
      setZoomStyle({
        display: "block",
        zoomX: `${xPercent}%`,
        zoomY: `${yPercent}%`,
      });
    };
  
    const handleMouseOut = () => {
      setZoomStyle({ display: "none", zoomX: "0%", zoomY: "0%" });
    };
  
    return (
      <div
        className="relative overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseOut={handleMouseOut}
      >
        <Image
          src={item?.images?.[0]?.image}
          width={600}
          height={600}
          alt="Zoom Image"
          className="w-full aspect-[2/3] object-cover"
        />
        <div
          className="absolute inset-0 bg-black"
          style={{
            backgroundImage: `url(${item?.images?.[0]?.image})`,
            backgroundSize: "200%",
            backgroundPosition: `${zoomStyle.zoomX} ${zoomStyle.zoomY}`,
            display: zoomStyle.display,
          }}
        ></div>
      </div>
    );
  };

export default Magnify