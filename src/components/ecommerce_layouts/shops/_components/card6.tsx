
"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Link from 'next/link'
import Animated from './_card_description/animated'
import ImageSlider from './_others/slider2'

interface ProductProps {
   item: object
}

function Card6({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <Link href='#' key={item.id} className='relative product_card hover:shadow-2xl'
         onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}
      >
         <ImageSlider item={item} />
         <Animated item={item} />
      </Link>
   )
}

export default Card6