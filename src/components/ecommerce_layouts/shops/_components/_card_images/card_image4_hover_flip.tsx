
"use client"
import Image from 'next/image'
import React, { useState } from 'react'

interface Item {
   id: number
   image: string
   hoveredImage: string
}

interface ProductProps {
   item: Item
}

function CardImage4({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div className='relative aspect-[2/3] '  onMouseEnter={() => setHover(item.id)}
      onMouseLeave={() => setHover(null)}>

         <Image
                    fill
                    loading="lazy" src={hover === item.id ? item?.hoveredImage : item?.image}
                    alt='image1'
                    className='w-full aspect-[2/3] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
                 />

      </div>
   )
}

export default CardImage4