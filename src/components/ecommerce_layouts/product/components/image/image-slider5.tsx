'use client'
import Image from "next/image";
import { useCallback, useEffect, useState, useRef } from "react";

const products = [
   {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
      tag: "new",
   },
   {
      id: 2,
      name: "Smartwatch",
      price: 149.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
      discountPercentage: 10, // 10% off
   },
   {
      id: 3,
      name: "Gaming Mouse",
      price: 49.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
      discountPercentage: 15, // 15% off
   },
   {
      id: 4,
      name: "Mechanical Keyboard",
      price: 89.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
      tag: "new",
   },
   {
      id: 5,
      name: "4K Monitor",
      price: 299.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
      discountPercentage: 20, // 20% off
   },
   {
      id: 6,
      name: "Bluetooth Speaker",
      price: 79.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
   },
   {
      id: 7,
      name: "Portable SSD",
      price: 129.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
      discountPercentage: 5, // 5% off
   },
   {
      id: 8,
      name: "Smartphone",
      price: 699.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
      tag: "new",
   },
];


//console.log(products);





export const ProductImageSlider5 = () => {
   const [currentSlider, setCurrentSlider] = useState(0);
   const sliders = [
      { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
      { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
      { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
      { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
      { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
      { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
   ];
   
   return (
      <div className="w-fit h-fit  overflow-hidden flex   flex-col items-start lg:justify-start justify-center gap-5 ">
        
         {/* Carousel container */}
         <div className="relative  overflow-hidden">
         <div
               className="flex transition-transform duration-600 ease-linear"
               style={{ transform: `translateX(-${currentSlider * 100}%)` }}
            >
               {sliders.map((slide, idx) => (
                 <div key={idx} className="relative w-full flex-shrink-0 aspect-4/5">
                   <Image style={{width:'100%'}}
                     width={600}
                     height={600}
                     src={slide.img}
                     className="  aspect-4/5 object-cover bg-black/20"
                     alt={`Slider - ${idx + 1}`} />
                 </div>
               ))}
            </div>
         </div>
          <div className=" h-fit scroll-effect hide-scrollbar flex flex-row  items-center mx-auto justify-center gap-3 sm:p-1">
            {sliders.map((slide, index) => {
               const { img, title } = slide;
               return (
                  <p 
                  onClick={() => setCurrentSlider(index)}
                  className={` ${currentSlider === index ? 'text-xl font-bold text-red-600' : 'text-lg'} cursor-pointer `}
                    key={index}>{index+1}</p>
             
               );
            })}
         </div>
      </div>
   )
};
