
"use client"
// import Image from 'next/image'
import React from 'react'
import Magnify from './magnify'
import { ProductProps, Variation, ProductImage,ImageData } from "../type";
function CardImage3({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   return (
      <div  className='relative aspect-[2/3] overflow-hidden group'>

         <Magnify item={item} />

      </div>
   )
}

export default CardImage3