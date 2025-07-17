
"use client"
import Image from 'next/image'
import React from 'react'
// import Magnify from './magnify'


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

function CardImage1({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   const image='/product_image/electronic.png'
   return (
      <div className='relative aspect-[2/3] hover:shadow-2xl' >
         <Image className='w-full aspect-[2/3] object-cover' fill src={item?.images[0]?.image} alt='image1' />
         < div className="absolute left-4 right-4 top-4 flex items-center justify-end">
            <div className="flex items-center">
               <svg width={30} className="heart-icon cursor-pointer fill-transparent stroke-black stroke-2 hover:fill-red-500 hover:stroke-red-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"></path></svg>
            </div>
         </div>


      </div>
   )
}

export default CardImage1