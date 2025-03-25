"use client"
import * as React from "react"
import { Button } from "@/components/ui/button";
// import { Rating } from "@smastrom/react-rating";
import { ChevronDown, Facebook, Heart, Instagram, Loader2, Minus, Plus, Share2, Twitter, Youtube } from "lucide-react";
import '@smastrom/react-rating/style.css'
import { useState } from "react";
// import SelectAttribute from "./others/selection_attribute";
// import SelectAttribute3 from "./others/selection_attribute3";
import DropdownVerticalSelectAttribute from "./others/dropdown_vertical_selection_attribute";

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


function CartAction_DropdownVertical() {
   const [count, setCount] = useState(1)
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const [hovered, setHovered] = useState(false)
   return (
      <div className='xl:px-10 '>
         

         {/* selection  */}
         <div className="my-10">
            <DropdownVerticalSelectAttribute />
         </div>
         <div className='flex flex-col  w-full gap-5 mb-5'>
            <div className='flex w-full justify-between items-center gap-5 border rounded-md'>
               <Button variant="ghost" onClick={() => {
                  if (count === 1) return setCount(1)
                  else return setCount(count - 1)
               }}>
                  <Minus />
               </Button>
               <span>{count}</span>
               <Button variant="ghost" onClick={() => {
                  return setCount(count + 1)
               }}>
                  <Plus />
               </Button>
            </div>
            <Button disabled={disabled} onClick={() => {
               setDisabled(true)
               setTimeout(() => setContent(<span className='flex gap-3'><Loader2 className="animate-spin" />
                  Please wait</span>), 3000)

            }}>{content}</Button>
         </div>
       
         <div className="flex  xl:justify-between gap-5 text-sm items-center "><span className="flex gap-3 cursor-pointer"><Heart className="text-xs" /> Add to Wishlist</span><span
            className="flex gap-3 cursor-pointer"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}>
            {hovered ? <span className="flex gap-3 ">
               <a href="https://www.facebook.com/sharer/sharer.php?u=https://csqebdapp.vercel.app/" target="_blank">
                  <Facebook className="text-xs rounded-full p-1 size-8 hover:bg-black hover:text-white" />
               </a>
               <a href="https://twitter.com/intent/tweet?url=https://yourwebsite.com&text=Check%20this%20out!" target="_blank">
                  <Twitter className="text-xs rounded-full p-1 size-8 hover:bg-black hover:text-white" />
               </a>
         
               <a href="https://www.instagram.com/ayman_shoity/" target="_blank">
                  <Instagram className="text-xs rounded-full p-1 size-8 hover:bg-black hover:text-white" />
               </a>


            </span> : <span className="flex gap-3 "><Share2 className="text-xs" /> <h1>Share</h1></span>}
         </span></div>


      </div>
   )
}

export default CartAction_DropdownVertical