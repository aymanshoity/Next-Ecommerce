
"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Link from 'next/link'
import Animated from './_card_description/animated'
import ImageSlider from './_others/slider2'
import { Badge } from "@/components/ui/badge"

interface ProductProps {
   item: object
}

function Card6({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div key={item.id} className='relative product_card hover:shadow-2xl border  h-fit '
         onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}
      >
         <ImageSlider item={item} />
         <Animated item={item} />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default Card6