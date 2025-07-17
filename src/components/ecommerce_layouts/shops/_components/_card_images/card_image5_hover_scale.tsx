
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

function CardImage5({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <div className='relative aspect-[2/3]'>

         <Image
            fill
            loading="lazy" src={item?.images[0]?.image? item?.images[0]?.image :"https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/0e8f16df-3b38-4124-ae7d-c9f4341b81bf-fac5cf94-87ba-4be6-8ed7-18784e76eea8.jpg"}
            alt='image1'
            className='w-full aspect-[2/3] object-cover transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
         />

      </div>
   )
}

export default CardImage5