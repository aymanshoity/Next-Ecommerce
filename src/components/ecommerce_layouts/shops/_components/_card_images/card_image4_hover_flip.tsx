
"use client"
import Image from 'next/image'
import React, { useState } from 'react'


interface ProductProps {
    item: {
      id: number;
      title: string;
      selling_price: number;
   }
}

function CardImage4({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div className='relative aspect-[2/3] ' onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}>

         <Image
            fill
            loading="lazy" src={hover === item.id ? '/product_image/bag.png' : '/product_image/electronic.png'}
            alt='image1'
            className='w-full aspect-[2/3] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />

      </div>
   )
}

export default CardImage4