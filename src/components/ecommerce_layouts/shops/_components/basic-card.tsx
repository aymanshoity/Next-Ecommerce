
"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Link from 'next/link'
import Animated from './_card_description/animated'
// import CardImage5 from './_card_images/card_image5'
// import CardImage4 from './_card_images/card_image4'
// import CardImage3 from './_card_images/card_image3'
import CardImage1 from './_card_images/card_image1'

interface ProductProps {
   item: object
}

function BasicCard({ item }: ProductProps) {
   const [hover, setHover] = useState<number | null>(null)
   return (
      <Link href={`http://localhost:3000/shop/${item.id}`} key={item.id} className='relative product_card hover:shadow-2xl'
      >

         <CardImage1 item={item}/>
         <Animated item={item} />
      </Link>
   )
}

export default BasicCard