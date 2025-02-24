import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { Eye } from 'lucide-react';
const products = [
   {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "/product_image/bag.jpg",
   },
   {
      id: 2,
      name: "Smartwatch",
      price: 149.99,
      image: "/product_image/electronic.jpg",
   },
   {
      id: 3,
      name: "Gaming Mouse",
      price: 49.99,
      image: "/product_image/shirt.jpg",
   },
   {
      id: 4,
      name: "Mechanical Keyboard",
      price: 89.99,
      image: "/product_image/model.jpg",
   },
   {
      id: 5,
      name: "4K Monitor",
      price: 299.99,
      image: "/product_image/bag.jpg",
   },
   {
      id: 6,
      name: "Bluetooth Speaker",
      price: 79.99,
      image: "/product_image/electronic.jpg",
   },
   {
      id: 7,
      name: "Portable SSD",
      price: 129.99,
      image: "/product_image/shirt.jpg",
   },
   {
      id: 8,
      name: "Smartphone",
      price: 699.99,
      image: "/product_image/model.jpg",
   },
];
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
 } from "@/components/ui/dialog"
import { Button } from '@/components/ui/button';
console.log(products);


function Product1() {
   return (
      <div className='bg-white my-10'>
         <h1 className='text-center font-semibold'>Explore Our Shop</h1>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            {
               products.map(item => {
                  return <Link href='#' key={item.id} className='relative product_card'>

                     <Image height={350} width={250} src={item?.image} alt='image1' />
                     < div className="absolute left-4 right-4 top-4 flex items-center justify-end">
                        <div className="flex items-center">
                           <svg width={30} className="heart-icon cursor-pointer fill-transparent stroke-black stroke-2 hover:fill-red-500 hover:stroke-red-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"></path></svg>
                        </div>
                     </div>

                     <div className='p-2'>
                        <p className='my-2 text-xl font-semibold'>{item?.name}</p>
                        <p className='price absolute'>{item?.price} $</p>
                        <p className='flex justify-between cart'><span>Add to Cart</span><span>
                        
                        <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle><Eye /></DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        
        <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
                        </span></p>
                     </div>
                  </Link>
               })
            }
         </div>
      </div>
   )
}

export default Product1