
"use client"
// import Image from 'next/image'
import React from 'react'
import Magnify from './magnify'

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

function CardImage3({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   return (
      <div  className='relative aspect-[2/3] overflow-hidden group'>

         <Magnify item={item} />

      </div>
   )
}

export default CardImage3