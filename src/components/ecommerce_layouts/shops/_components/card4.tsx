
"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Link from 'next/link'
import Animated from './_card_description/animated'

interface ProductProps {
   item: object
}

function Card4({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <Link href='#' key={item.id} className='relative product_card hover:shadow-2xl'
         onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}
      >

         <Image
            height={350} width={250}
            loading="lazy" src={hover === item.id ? item?.hoveredImage : item?.image}
            alt='image1'
            className='transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />


         <Animated item={item} />
      </Link>
   )
}

export default Card4