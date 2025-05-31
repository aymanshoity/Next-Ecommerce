
"use client"
// import Image from 'next/image'
import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import AnimatedSlider from './_card_description/animated(slider)'
import ImageSlider from './_card_images/slider2'
import Link from 'next/link'

type ProductProps= {
   item: {
      id: number;
      title: string;
      selling_price: number;
      images: any;
   }
}

function SliderCard({ item }: ProductProps) {
   
   return (
      <div key={item.id} className='relative product_card hover:shadow-2xl border  h-fit '
        
      >
         <ImageSlider item={item} />
         <AnimatedSlider item={{ ...item, id: item.id }} />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default SliderCard