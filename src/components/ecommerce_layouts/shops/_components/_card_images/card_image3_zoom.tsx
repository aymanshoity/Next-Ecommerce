
"use client"
// import Image from 'next/image'
import React from 'react'
import Magnify from './magnify'

interface ProductProps {
   item: { image: string }
}

function CardImage3({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   return (
      <div  className='relative aspect-[2/3] overflow-hidden group'>

         <Magnify item={item} />

      </div>
   )
}

export default CardImage3