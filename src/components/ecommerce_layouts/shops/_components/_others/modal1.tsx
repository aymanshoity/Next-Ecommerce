'use client'
import { Rating } from '@smastrom/react-rating'
import { Eye, Minus, Plus ,Loader2, Share2, Heart} from 'lucide-react';
import '@smastrom/react-rating/style.css'
import React, { useState } from 'react'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog"
// import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ImageSlider } from '@/components/ecommerce_layouts/shops/_components/_others/slider';


interface Item {
   name: string;
   price: number;
   image?: string;
   hoveredImage: string;
}

interface ProductProps {
   item: Item;
}

function Modal1({ item }: ProductProps) {
   const [count,setCount]=useState(1)
   const [content,setContent]=useState('Add to Cart')
   const [disabled,setDisabled]=useState(false)
   return (
      <div>
         <Dialog>
            <DialogTrigger asChild>
               <Eye />
            </DialogTrigger>
            <DialogContent className="lg:max-w-[1024px] md:max-w-[800px] max-w-[300px]  ">
               <DialogHeader>
                 <DialogTitle>Edit profile</DialogTitle>
                  <DialogDescription>
                     Make changes to your profile here. Click save when you're done.
                  </DialogDescription>
               </DialogHeader>
               <div className='w-full flex lg:flex-row flex-col items-start justify-between'>
                  <div className='flex-1'>
                     <ImageSlider item={{ ...item, image: item.image || '' }} />
                     {/* <Image height={450} width={350} src={item?.image} alt='image1' /> */}
                  </div>
                  <div className='flex-1'>
                     <h1 className='text-2xl mb-3'>{item?.name}</h1>
                     <p className='mb-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. </p>
                     <Rating className='mb-1'
                        style={{ maxWidth: 80 }}
                        value={4}
                        readOnly
                     />
                     <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
                     <p className='mb-5 text-3xl'>{item?.price} $</p>
                     <div className='flex gap-5 mb-5'>
                      <div className='flex items-center gap-5 border rounded-md'>
                      <Button variant="ghost" size="icon" onClick={()=>{
                        if(count===1) return setCount(1)
                           else return setCount(count-1)
                      }}>
                        <Minus />
                        </Button>
                        <span>{count}</span>
                        <Button variant="ghost" size="icon" onClick={()=>{
                         return setCount(count+1)
                      }}>
                        <Plus />
                        </Button>
                      </div>
                        <Button disabled={disabled} onClick={()=>{
                           setDisabled(true)
                           setTimeout(() => setContent('Please wait'), 3000)
                           
                        }}>{content}</Button>
                     </div>
                     <p className='mb-1 text-xs text-gray-400'>SKU:</p>
                     <p className='mb-1 text-xs text-gray-400'>Category:</p>
                     <p className='mb-5 text-xs text-gray-400'>Tag:</p>
                     <Button className='rounded-full p-5 mr-3'><Share2 className='text-2xl' /></Button>
                     <Button className='rounded-full p-5'> <Heart/></Button>
                     
                  </div>

               </div>

               <DialogFooter>

               </DialogFooter>
            </DialogContent>
         </Dialog>
      </div>
   )
}

export default Modal1