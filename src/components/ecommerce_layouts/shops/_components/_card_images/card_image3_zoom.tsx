
"use client"
// import Image from 'next/image'
import React from 'react'
import Magnify from './magnify'

interface ProductProps {
   item: { image: string }
}

function CardImage3({ item }: ProductProps) {
   // const [hover, setHover] = useState<number | null>(null)
   return (
      <div  >

         <Magnify item={{ image: "example-image-url.jpg" }} />

      </div>
   )
}

export default CardImage3