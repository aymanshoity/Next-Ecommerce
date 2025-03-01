"use client"
import { Button } from "@/components/ui/button";
import { Rating } from "@smastrom/react-rating";
import { Heart, Loader2, Minus, Plus, Share2 } from "lucide-react";
import Image from "next/image";
import '@smastrom/react-rating/style.css'
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import RelatedProduct from "../product/components/relatedProducts";
import ProductTabs from "../product/components/productTabs";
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
export const Shop = () => {
   const [currentSlider, setCurrentSlider] = useState(0);
   const [count, setCount] = useState(1)
   const [content, setContent] = useState('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const sliders = [{ img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },];
   // if you don't want to change the slider automatically then you can just remove the useEffect
   // useEffect(() => {
   //   const intervalId = setInterval(() => setCurrentSlider(currentSlider === sliders.length - 1 ? 0 : currentSlider + 1), 5000);
   //   return () => clearInterval(intervalId);
   // }, [currentSlider]);

   return (
      <div className="w-full my-6 px-10 ">
         <div className="flex lg:flex-row flex-col  items-start lg:justify-evenly gap-5 w-full">
            <div className="flex-1 flex lg:flex-row flex-col-reverse  items-start w-full ">
               {/* slider container */}
               <div className="flex lg:flex-col flex-row lg:justify-start justify-center items-center gap-3 p-2">
                  {/* sliders */}
                  {sliders.map((slide, inx) => (
                     <Image width={50} height={30} onClick={() => setCurrentSlider(inx)} key={inx}
                        src={slide.img} className={` ${currentSlider === inx ? 'border-1 border-black p-px' : ''}  cursor-pointer`}
                        alt={slide.title} />
                  ))}
               </div>
               <div className="w-full h-[560px] object-fit flex flex-col items-center justify-end gap-5 lg:gap-10 bg-cover bg-center before:absolute before:bg-black/30 before:inset-0 transform duration-1000 ease-linear"
                  style={{ backgroundImage: `url(${sliders[currentSlider].img})` }}>
                  {/* text container here */}
                  <div className="drop-shadow-lg text-white text-center px-5 ">
                     <h1 className="text-sm  font-semibold mb-3">{sliders[currentSlider].title}</h1>
                     <p className="text-xs mb-4">{sliders[currentSlider].des}</p>
                  </div>
               </div>

            </div>

            <div className='flex-1 lg:px-10  w-full'>
               <h1 className='text-4xl mb-3'>{products[0]?.name}</h1>
               <p className='mb-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. </p>
               <Rating className='mb-1'
                  style={{ maxWidth: 80 }}
                  value={4}
                  readOnly
               />
               <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
               <p className='mb-5 text-4xl'>{products[0]?.price} $</p>
               <div className='flex w-full gap-5 mb-5'>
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
               <div className="flex gap-10 text-sm items-center "><span className="flex gap-3 cursor-pointer"><Heart className="text-xs" /> Add to Wishlist</span><span className="flex gap-3 cursor-pointer"><Share2 className="text-xs" /> Share</span></div>


            </div>
         </div>

         {/* tab */}
         <div className="w-full my-10">
            <ProductTabs/>

         </div>
         <RelatedProduct />


      </div>
   )
};
