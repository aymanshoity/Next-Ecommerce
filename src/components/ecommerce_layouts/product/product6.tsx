"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'
// import Modal1 from './components/modal1';
import { Heart } from 'lucide-react';
import ImageSlider from './components/slider2';
import Modal1 from './components/modal1';

const products = [
   {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
   },
   {
      id: 2,
      name: "Smartwatch",
      price: 149.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
   },
   {
      id: 3,
      name: "Gaming Mouse",
      price: 49.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
   },
   {
      id: 4,
      name: "Mechanical Keyboard",
      price: 89.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
   {
      id: 5,
      name: "4K Monitor",
      price: 299.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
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
   },
   {
      id: 8,
      name: "Smartphone",
      price: 699.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
];


console.log(products);


function Product6() {
   const [hover, setHover] = useState<number | null>(null)

   return (
      <div className='bg-white my-10'>
         <h1 className='text-center font-semibold'>Explore Our Shop</h1>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            {
               products.map(item => {
                  return <Link href='#' key={item.id} className='relative product_card hover:shadow-2xl'
                  onMouseEnter={() => setHover(item.id)}
                  onMouseLeave={() => setHover(null)}
                  >

                     {/* <Image
                      height={350} width={250} 
                       loading="lazy" src={ item?.image}
                        alt='image1' 
                        className='transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
                        /> */}
                 
                        <ImageSlider item={item}/>
                     <div className='p-2 details bg-white'>
                        <span className=''>
                           <p className='my-2 text-xl font-semibold'>{item?.name}</p>
                           <p className=''>{item?.price} $</p>
                        </span>
                        <span className='flex justify-between cart'><span>Add to Cart</span><span>
                           <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
                        </span></span>
                     </div>
                  </Link>
               })
            }
         </div>
      </div>
   )
}

export default Product6