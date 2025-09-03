
"use client"
// import Image from 'next/image'
import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import AnimatedSlider from './_card_description/animated(slider)'
import ImageSlider from './_card_images/slider2'
import Link from 'next/link'
import CardImage4 from './_card_images/card_image4_hover_flip'
import CardImage1 from './_card_images/card_image1'
import { ProductProps, Variation, ProductImage,ImageData } from "./type";

function CardComponent({ item }: ProductProps) {

   return (
      <div key={item?.id} className='relative product_card hover:shadow-xl h-fit'
      >
         {/* <ImageSlider item={{ ...item, id: item.id }} /> */}
          <CardImage1 item={{ ...item, id: item.id }} />
         <AnimatedSlider item={{ ...item, id: item.id }}  />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default CardComponent