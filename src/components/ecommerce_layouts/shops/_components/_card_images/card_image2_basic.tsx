
"use client"
import Image from 'next/image'
import React from 'react'
// import Magnify from './magnify'

interface ProductProps {
   item: {
      image: string;
   }
}

function CardImage2({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   return (
      <div  className='relative aspect-[2/3]'>

         <Image className='w-full aspect-[2/3] object-cover' fill src={item?.image} alt='image1' />

      </div>
   )
}

export default CardImage2