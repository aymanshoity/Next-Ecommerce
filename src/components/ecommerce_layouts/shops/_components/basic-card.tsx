
"use client"
import Image from 'next/image'
import React, { JSX, useState } from 'react'
import Link from 'next/link'
import Animated from './_card_description/animated'
// import CardImage5 from './_card_images/card_image5'
// import CardImage4 from './_card_images/card_image4'
// import CardImage3 from './_card_images/card_image3'
import CardImage1 from './_card_images/card_image1'
import Magnify from './_card_images/magnify'
import CardImage3 from './_card_images/card_image3_zoom'
import CardImage4 from './_card_images/card_image4_hover_flip'
import CardImage2 from './_card_images/card_image2_basic'
import CardImage5 from './_card_images/card_image5_hover_scale'
import Basic from './_card_description/basic'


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
    is_vat_included: boolean;
  }
}

function BasicCard({ item }: ProductProps): JSX.Element {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <div key={item.id} className='relative product_card hover:shadow-2xl'
    >
      <Link href={`/product/${item.id}`}>
        <CardImage4 item={{ ...item, id: item.id }} /></Link>
      <Link href={`/product/${item.id}`}>
        <Basic item={{ ...item, id: item.id }} />
      </Link>
    </div>
  )
}

export default BasicCard