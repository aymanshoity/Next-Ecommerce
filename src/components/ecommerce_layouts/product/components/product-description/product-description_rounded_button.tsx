"use client"
import * as React from "react"
import { Button } from "@/components/ui/button";
import { Rating } from "@smastrom/react-rating";
import { ChevronDown, Facebook, Heart, Instagram, Loader2, Minus, Plus, Share2, Twitter, Youtube } from "lucide-react";
import '@smastrom/react-rating/style.css'
import { useState } from "react";
<<<<<<< HEAD:src/components/ecommerce_layouts/product/components/product-description/product-description_rounded_button.tsx
import AdditionalInfo from "./others/additional-info";
import Reviews from "./others/reviews";
import Description from "./others/description";
import ColoredRoundedButtonSelectAttribute from "./others/colored_rounded_button_selection_attribute";
=======
// import SelectAttribute from "./others/selection_attribute";
import AdditionalInfo from "./others/additional-info";
import Reviews from "./others/reviews";
import Description from "./others/description";
// import SelectAttribute2 from "./others/selection_attribute2";
// import SelectAttribute4 from "./others/selection_attribute4";
import SelectAttribute5 from "./others/selection_attribute5";
>>>>>>> 451ced7ebd6956287e1d4fe8cf80cc4daf6764b4:src/components/ecommerce_layouts/product/components/product-description/product-description3.tsx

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


function ProductDescription_RoundedButton() {
   const [count, setCount] = useState(1)
   const [content, setContent] = useState('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const [hovered, setHovered] = useState(false)
   return (
      <div className=' '>
         <h1 className='text-4xl mb-3'>{products[0]?.name}</h1>
         <p className='mb-2'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore alias molestias, at aperiam impedit ipsum incidunt ex ab rem vitae eaque beatae omnis, fuga dignissimos mollitia quos voluptate asperiores officia?</p>
         <Rating className='mb-1'
            style={{ maxWidth: 80 }}
            value={4}
            readOnly
         />
         <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
         <p className='mb-5 text-4xl'>{products[0]?.price} $</p>



         {/* selection  */}
         <div className="my-10">
            <ColoredRoundedButtonSelectAttribute />
         </div>
         <div className='flex  w-full gap-5 mb-5'>
            <div className='flex items-center gap-5 border rounded-md'>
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
               setTimeout(setContent(<span className='flex gap-3'><Loader2 className="animate-spin" />
                  Please wait</span>), 3000)

            }}>{content}</Button>
         </div>
         <p className='mb-1 text-xs '>SKU:</p>
         <p className='mb-1 text-xs '>Category:</p>
         <p className='mb-5 text-xs '>Tag:</p>
         <div className="flex xl:justify-between gap-5 text-sm items-center "><span className="flex gap-3 cursor-pointer"><Heart className="text-xs" /> Add to Wishlist</span><span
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
         <div className="flex xl:justify-between gap-5 text-sm items-center my-5">
            <Description/>
            <AdditionalInfo />
            <Reviews />
         </div>

      </div>
   )
}

export default ProductDescription_RoundedButton