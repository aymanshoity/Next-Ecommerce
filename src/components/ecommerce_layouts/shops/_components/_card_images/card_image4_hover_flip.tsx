
"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { ProductProps, Variation, ProductImage,ImageData } from "../type";
function CardImage4({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   console.log(item?.images[0]?.image)
  
   return (
      <div className='relative aspect-[2/3] ' onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}>

         <Image
            fill
            loading="lazy" src={hover === item.id ? item?.images[0]?.image : item?.images[0]?.image}
            alt='image1'
            className='w-full aspect-[2/3] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />

      </div>
   )
}

export default CardImage4