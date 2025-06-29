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
type ProductImage = {
  id: number;
  image: string;
};

type ProductProps = {
  item: {
    id: number;
    title: string;
    selling_price: number;
    images: ProductImage[];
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
    discount: 0,
    image: item?.images[0]?.image
  }
  return (
    <div className='pt-4 px-4 details bg-white'>
      <span className='my-2'>
        <Link href={`/product/${item.id}`}><p className='font-regular'>{item?.title}</p></Link>
        <Link href={`/product/${item.id}`}> <p className='text-sm font-semibold mt-1'>{item?.selling_price} BDT</p></Link>
      </span>
      <span className='flex items-center justify-between mt-2 cart '>
        <span
          onClick={() => {
            dispatch(addToCart(cartItemSend))
            return toast("New In to Cart", { description: `${item.title} Added to the Cart`, })
          }
          } className='cursor-pointer my-2 text-sm font-semibold'
        >ADD TO CART</span>
        <span>
          <span className='flex gap-4'><Heart onClick={() => {
            dispatch(addToWishBucket(cartItemSend))
            return toast("New In to WishList", { description: `${item.title} Added to the Wish Bucket`, })
          }

          } /> <Modal1 item={item} /></span>
        </span></span>


    </div >

  )
}

export default AnimatedSlider