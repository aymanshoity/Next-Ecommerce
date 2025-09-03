
"use client"
import Image from 'next/image'
import React from 'react'
import { ProductProps, Variation, ProductImage,ImageData } from "../type";
function CardImage2({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   const image='/product_image/electronic.png'
   return (
      <div  className='relative aspect-[2/3]'>

         <Image className='w-full aspect-[2/3] object-cover' fill src={image} alt='image1' />

      </div>
   )
}

export default CardImage2