
"use client"
// import Image from 'next/image'
import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import AnimatedSlider from './_card_description/animated(slider)'
import ImageSlider from './_card_images/slider2'
import Link from 'next/link'

type ProductImage = {
  id: number;
  image: string;
  product_id: number;
  attribute_variation_id: number;
  key: string;
  is_cover: boolean;
};

type Variation = {
  id: number;
  title: string;
  price: number;
  sku: string;
};

type ProductProps = {
  item: {
    id: number;
    title: string;
    selling_price: number;
    images: ProductImage[];
    variations: Variation[];
    vat?: number;
    discount?: number;
    has_variation?: boolean;
    is_vat_included:boolean;
  }
}

function SliderCard({ item }: ProductProps) {

   return (
      <div key={item?.id} className='relative product_card hover:shadow-xl h-fit'
      >
         <ImageSlider item={{ ...item, id: item.id }} />
         <AnimatedSlider item={{ ...item, id: item.id }}  />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default SliderCard