import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { addToCart } from '@/redux/features/cart/cartSlice'
import { useCartStore } from '@/store/cart_store'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useDispatch } from 'react-redux'

type ProductProps ={
      item: {
    id: number;
    title: string;
    selling_price: number;
  }
}

function Basic({ item }: ProductProps) {
 const dispatch=useDispatch()
  const cartItemSend = {
  id: item?.title,
  name: item?.title,
  price: item?.selling_price,
  quantity: 1,
  vat: 0,
  discount: 0
}
  return (
     
<div className='p-2 details bg-white'>
      <span className=''>
        <p className='my-2 text-xl font-semibold'>{item?.title}</p>
        <p className=''>{item?.selling_price} $</p>
      </span>
      <Link href={`/shop/${item.id}`}>
      <span onClick={() =>{
          console.log(item)
          console.log(cartItemSend)
          dispatch(addToCart(cartItemSend))
        }} className='flex justify-between cart'><span>Add to Cart</span><span>
        <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
      </span></span></Link>
    </div>
     
    
  )
}

export default Basic