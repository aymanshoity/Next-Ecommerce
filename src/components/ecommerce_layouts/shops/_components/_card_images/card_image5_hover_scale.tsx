
"use client"
import Image from 'next/image'
import React, { useState } from 'react'

interface ProductItem {
   image: string;
}

interface ProductProps {
   item: ProductItem;
}

function CardImage5({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div className='relative aspect-[2/3]'>

         <Image
            fill
            loading="lazy" src={'/product_image/electronic.png'}
            alt='image1'
            className='w-full aspect-[2/3] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />

      </div>
   )
}

export default CardImage5