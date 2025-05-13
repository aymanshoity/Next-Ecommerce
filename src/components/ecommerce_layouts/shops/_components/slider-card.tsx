
"use client"
// import Image from 'next/image'
import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import AnimatedSlider from './_card_description/animated(slider)'
import ImageSlider from './_card_images/slider2'

type ProductProps= {
   item: {
      id: number;
      image: string;
      name: string;
      price: number;
      hoveredImage: string;
   }
}

function SliderCard({ item }: ProductProps) {
   
   return (
      <div key={item.id} className='relative product_card hover:shadow-2xl border  h-fit '
        
      >
         <ImageSlider item={item} />
         <AnimatedSlider item={{ ...item, id: item.id.toString() }} />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default SliderCard