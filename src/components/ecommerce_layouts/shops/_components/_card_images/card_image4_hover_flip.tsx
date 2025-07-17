
"use client"
import Image from 'next/image'
import React, { useState } from 'react'


interface ImageData {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
  key: string;
  is_cover: boolean;
}

type ProductImage = {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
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
  }
}

function CardImage4({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   console.log(item?.images[0]?.image)
  
   return (
      <div className='relative aspect-[2/3] ' onMouseEnter={() => setHover(item.id)}
         onMouseLeave={() => setHover(null)}>

         <Image
            fill
            loading="lazy" src={hover === item.id ? item?.images[0]?.image : item?.images[0]?.image}
            alt='image1'
            className='w-full aspect-[2/3] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />

      </div>
   )
}

export default CardImage4