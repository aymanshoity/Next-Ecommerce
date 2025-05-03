import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'


function CartPage() {
   return (
      <Link href="/cart">
         <Button variant={'ghost'} className="relative w-fit cursor-pointer rounded-full">
            <ShoppingCart className="size-5" />
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">7</span>
         </Button>
      </Link>
   )
}

export default CartPage