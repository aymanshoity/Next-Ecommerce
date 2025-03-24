
"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Magnify from './magnify'

interface ProductProps {
   item: object
}

function CardImage3({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   return (
      <div  >

         <Magnify item={item} />

      </div>
   )
}

export default CardImage3