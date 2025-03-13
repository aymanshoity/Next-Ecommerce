
"use client"
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import Animated from './_card_description/animated'
import Magnify from './_others/magnify'

interface ProductProps {
   item: object
}

function Card3({ item }: ProductProps) {
   return (
      <Link href='#' onClick={(e) => e.preventDefault()} key={item.id} className='relative product_card hover:shadow-2xl'>
         <Magnify item={item} />

         <Animated item={item} />
      </Link>
   )
}

export default Card3