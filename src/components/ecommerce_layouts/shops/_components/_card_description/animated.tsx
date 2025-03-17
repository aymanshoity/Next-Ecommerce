import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface ProductProps {
  item: object
}

function Animated({ item }: ProductProps) {
  return (
    <div className='p-2 details bg-white'>
      <Link href={`http://localhost:3000/shop/${item.id}`}>
        <span className=''>
          <p className='my-2 xl:text-xl lg:text-lg font-semibold'>{item?.name}</p>
          <p className=''>{item?.price} $</p>
        </span>
        <span className='flex justify-between cart'><span>Add to Cart</span><span>
          <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
        </span></span>
      </Link>

    </div>

  )
}

export default Animated