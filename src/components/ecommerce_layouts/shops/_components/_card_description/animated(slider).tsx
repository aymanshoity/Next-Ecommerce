import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface Item {
  id: string;
  name: string;
  price: number;
  hoveredImage: string; // Added hoveredImage property
}

interface ProductProps {
  item: Item;
}

function AnimatedSlider({ item }: ProductProps) {
  return (
    <div className='p-2  details bg-white'>
      <Link href={`http://localhost:3000/shop/${item.id}`}>
        <span className=''>
          <p className='my-2  lg:text-lg font-bold'>{item?.name}</p>
          <p className='text-2xl'>{item?.price} $</p>
        </span>
        <span className='flex justify-between cart mt-3'><span>Add to Cart</span><span>
          <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
        </span></span>
      </Link>

    </div>

  )
}

export default AnimatedSlider