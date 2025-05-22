"use client"
import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { addToCart } from '@/redux/features/cart/cartSlice';
import { addToWishBucket } from '@/redux/features/wishList/wishListSlice';
import store from '@/redux/store';
import { useCartStore } from '@/store/cart_store';
import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useDispatch } from 'react-redux';
import { toast } from "sonner"
type ProductProps = {
  item: {
    id: number;
    title: string;
    selling_price: number;
  }
}

function AnimatedSlider({ item }: ProductProps) {
  const dispatch = useDispatch()
  const cartItemSend = {
    id: item?.title,
    name: item?.title,
    price: item?.selling_price,
    quantity: 1,
    vat: 0,
    discount: 0
  }
  return (
    <div className='p-2  details bg-white'>

      <span className=''>
        <Link href={`/shop/${item.id}`}><p className='my-2  lg:text-lg font-semibold'>{item?.title}</p></Link>
        <Link href={`/shop/${item.id}`}> <p className='text-2xl'>{item?.selling_price} $</p></Link>
      </span>
      <span  className='flex justify-between  cart mt-3'><span 
      onClick={() => {
        dispatch(addToCart(cartItemSend))
        return toast("New In to Cart", {description: `${item.title} Added to the Cart`,})
      }
      } className='cursor-pointer'
      >Add to Cart</span><span>
        <span className='flex gap-5'><Heart onClick={()=> 
         { dispatch(addToWishBucket(cartItemSend))
          return toast("New In to WishList", {description: `${item.title} Added to the Wish Bucket`,})}
          
          }  /> <Modal1 item={item} /></span>
      </span></span>


    </div >

  )
}

export default AnimatedSlider