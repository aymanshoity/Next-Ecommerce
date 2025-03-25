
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
      <div  >

         <Image className='w-full h-[350px] object-cover' height={600} width={600} src={item?.image} alt='image1' />

      </div>
   )
}

export default CardImage2