
"use client"
// import Image from 'next/image'
import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import AnimatedSlider from './_card_description/animated(slider)'
import ImageSlider from './_card_images/slider2'

interface ProductProps {
   item: object
}

function SliderCard({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div key={item.id} className='relative product_card hover:shadow-2xl border  h-fit '
         onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}
      >
         <ImageSlider item={item} />
         <AnimatedSlider item={item} />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default SliderCard