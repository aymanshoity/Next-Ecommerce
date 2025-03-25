import Image from 'next/image'
import React from 'react'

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

const sliders = [{ img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },];


import { useState, useCallback } from 'react';

function ProductImageSlider1() {
   const [currentSlider, setCurrentSlider] = useState(0);
   const [prevSlider, setPrevSlider] = useState(0);

   const prevSliderHandler = () => setCurrentSlider((currentSlider) => currentSlider === 0 ? sliders.length - 1 : currentSlider - 1);
   const nextSlider = useCallback(() => setCurrentSlider((currentSlider) => currentSlider === sliders.length - 1 ? 0 : currentSlider + 1), []);


   const handleClick=(inx: number): void=>{
      setPrevSlider(currentSlider)
      setCurrentSlider(inx)
   }
   return (
      <div className=" flex xl:flex-row flex-col-reverse  items-start gap-5  w-full">
         {/* slider container */}
         <div className="flex xl:flex-col flex-row lg:justify-start justify-center items-center gap-3  ">
            {/* sliders */}
            {sliders.map((slide, inx) => (

               <Image width={80} height={70} onClick={() => handleClick(inx)} key={inx}
                  src={slide.img} className={` ${currentSlider === inx ? 'border-1 border-black p-px' : ''}  cursor-pointer`}
                  alt={slide.title} />
            ))}
         </div>

         {/* <Image  width={640} height={640} className=" lg:size-[640px] size-full  transition-transform duration-400 ease-in-out opacity-100  " src={sliders
         [currentSlider].img} alt="product" /> */}

         <div className="overflow-hidden relative w-[640px] h-[640px]">
         <div className="overflow-hidden relative w-[640px] h-[640px]">
            {/* Previous Image (slides out) */}
            <Image
               width={640}
               height={640}
               className={`absolute top-0 left-0 transition-transform duration-1000 ease-in-out transform object-cover ${
                  prevSlider === 0 ? 'translate-x-0' : 'translate-x-full'
               }`}
               src={sliders[prevSlider].img}
               alt="product"
            />
            
            {/* Current Image (slides in) */}
            <div className=" flex flex-col items-center justify-center  before:absolute before:bg-black/50 before:inset-0 transform duration-1000 ease-linear"
                >
                  <Image
               width={640}
               height={640}
               className={`absolute inset-0 object-center transition-transform duration-1000 ease-in-out transform ${
                  currentSlider === 0 ? 'translate-x-0' : '-translate-x-full'
               }`}
               src={sliders[currentSlider].img}
               alt="product"
            />
            </div>
          
         </div>
         </div>


      </div>
   )
}

export default ProductImageSlider1