
import Image from 'next/image'
import React from 'react'
import Basic from './_card_description/basic'
import Link from 'next/link'
import Animated from './_card_description/animated'

interface ProductProps {
   item: object
}

function Card2({ item }: ProductProps) {
  return (
   <Link href='#' key={item.id} className='relative product_card hover:shadow-2xl'>

                     <Image height={350} width={250} src={item?.image} alt='image1' />

                     <Animated item={item}/>
                  </Link>
  )
}

export default Card2