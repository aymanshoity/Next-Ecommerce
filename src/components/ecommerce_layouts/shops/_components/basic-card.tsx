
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

interface ProductItem {
   id: string;
   image: string;
   name: string;
   price: number;
   hoveredImage: string;
}

interface ProductProps {
   item: ProductItem;
}

function BasicCard({ item }: ProductProps): JSX.Element {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <Link href={`http://localhost:3000/shop/${item.id}`} key={item.id} className='relative product_card hover:shadow-2xl'
      >

         <CardImage3 item={item}/>
         {/* <Magnify item={item} /> */}
         <Animated item={item} />
      </Link>
   )
}

export default BasicCard