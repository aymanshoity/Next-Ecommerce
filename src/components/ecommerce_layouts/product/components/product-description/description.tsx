"use client"
import * as React from "react"
// import { Button } from "@/components/ui/button";
import { Rating } from "@smastrom/react-rating";
// import { ChevronDown, Facebook, Heart, Instagram, Loader2, Minus, Plus, Share2, Twitter, Youtube } from "lucide-react";
import '@smastrom/react-rating/style.css'
// import { useState } from "react";
// import SelectAttribute from "./others/selection_attribute";
import AdditionalInfo from "./others/additional-info";
import Reviews from "./others/reviews";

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


function Description() {
   
   return (
      <div className='xl:px-10 '>
         <h1 className='text-4xl mb-3'>{products[0]?.name}</h1>
         <p className='mb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias numquam nisi magnam architecto illum facere. Inventore id ducimus, saepe aspernatur amet deleniti explicabo laboriosam corrupti distinctio quo ipsa vitae iure!</p>
         <Rating className='mb-1'
            style={{ maxWidth: 80 }}
            value={4}
            readOnly
         />
         <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
         <p className='mb-5 text-4xl'>{products[0]?.price} $</p>

         <p className='mb-1 text-xs '>SKU:</p>
         <p className='mb-1 text-xs '>Category:</p>
         <p className='mb-5 text-xs '>Tag:</p>
         <hr />
         <div className="flex xl:justify-between gap-5 text-sm items-center my-5">
            <AdditionalInfo />
            <Reviews />
         </div>


      </div>
   )
}

export default Description