
"use client"
import Image from 'next/image'
import React, { useState } from 'react'

interface ProductProps {
   item: object
}

function CardImage5({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div >

         <Image
            height={600} width={600}
            loading="lazy" src={item?.image}
            alt='image1'
            className='w-full h-[350px] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />

      </div>
   )
}

export default CardImage5