"use client"
import { Button } from '@/components/ui/button'
import { RootState } from '@/redux/store'
import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useSelector } from 'react-redux'


function CartPage() {
   
   if (typeof window == 'undefined') {
     return null
   }else{
      // const cart = useSelector((state:RootState) =>state.cart.cart)

      return (
      <Link href="/cart">
         <Button variant={'ghost'} className="relative w-fit cursor-pointer rounded-full">
            <ShoppingCart className="size-5" />
            <span className="absolute -right-1 -top-2 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">9</span>
         </Button>
      </Link>
   )
   }
   
}

export default CartPage