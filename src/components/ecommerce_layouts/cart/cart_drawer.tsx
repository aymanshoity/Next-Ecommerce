"use client"
import React, { useEffect, useRef, useState } from 'react'

import { Button } from "@/components/ui/button";
import {
   Sheet,
   SheetContent,
   SheetDescription,
   SheetFooter,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from "@/components/ui/sheet"
import { Minus, Plus, Section, ShoppingCart, Trash2 } from 'lucide-react'
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { decrementCartItem, incrementCartItem, removeItemFromCart } from '@/redux/features/cart/cartSlice';
import { useRouter } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { pushCartViewItemList, pushRemoveCartItem } from '@/lib/gtm';

function CartDrawer() {
   const [open, setOpen] = useState(false);
   const totalPrice = useRef(0)
   const dispatch = useDispatch()
   const router = useRouter()
   const user = useSelector((state: RootState) => state.user.is_authenticated)
   // console.log(user)
   const cart = useSelector((state: RootState) => state.cart.cart)
   const calculationResult = useSelector((state: RootState) => state.cart.calculationResult);
   const couponCode = "DISCOUNT10"
   const couponCodeInput = useRef(' ')

   const pushedProducts = cart?.map((item: any) => {
      return {
         id: item.id,
         name: item.title,
         price: item.selling_price,
         brand: item.brand?.title,
         vat: item.vat,
         discount: item.discount,
         variation: item.variation,
         quantity: item.quantity,
         is_vat_included: item.is_vat_included,
         image: item.image,
      }
   })
   useEffect(() => {
      {
         pushCartViewItemList(
            pushedProducts,

         )
      };
   }, [pushedProducts]);
   // console.log(cart)
   return (


      <Sheet open={open} onOpenChange={setOpen}>
         <SheetTrigger className="ml-2 relative w-fit cursor-pointer rounded-full">
            <ShoppingCart onClick={() => setOpen(true)} className="size-5 " />
            <span className="absolute -right-3 -top-3 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{cart.length}</span>

         </SheetTrigger>
         <SheetContent className='overflow-y-auto '>
            <SheetHeader>
               <SheetTitle className='text-lg'>My Cart</SheetTitle>
               <SheetDescription asChild >
                  <div>
                     {cart.map((invoice, idx) => (
                        <div key={idx} className='flex flex-row items-start gap-5 my-5 border-b-2 p-2'>

                           <Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src={invoice?.image} alt='dress' />
                           <div className='flex-1 flex flex-col gap-2 w-full'>
                              <div className=' flex flex-row items-center justify-between w-full'>
                                 <h1 className='font-semibold '>{invoice.name?.slice(0, 25)}...</h1> <Trash2 onClick={() => {
                                    dispatch(removeItemFromCart(invoice))
                                    return pushRemoveCartItem({
                                       id: invoice.id,
                                       name: invoice.name,
                                       price: invoice.price,
                                       vat: invoice.vat,
                                       discount: invoice.discount,
                                       variation: invoice.variation,
                                       quantity: invoice.quantity,
                                       is_vat_included: invoice.is_vat_included,
                                       image: invoice.image,
                                    })
                                 }} className='text-red-600 size-[20px]  cursor-pointer  ' />
                              </div>

                              <span className='text-gray-400 text-xs w-full flex gap-2'><h1>Variation: {invoice?.variation} </h1></span>
                              {/* <span className='text-gray-400 text-xs w-full flex flex-row items-center gap-5'>Ratings:  <Rating className=''
                                                              style={{ maxWidth: 60 }}
                                                              value={4}
                                                              readOnly
                                                           /></span> */}
                              <div className='flex flex-col-reverse gap-3 w-full'>
                                 <>
                                    <span className='text-sm'>Price: {(invoice.quantity * invoice.price).toFixed(2)} BDT</span>
                                 </>

                                 <div className='flex gap-2 items-center w-fit  justify-center '>
                                    <Button size={'sm'} variant={'secondary'} onClick={() => dispatch(decrementCartItem(invoice))}>
                                       <Minus />
                                    </Button>
                                    <span className='text-sm text-black'>{invoice.quantity}</span>
                                    <Button size={'sm'} variant={'secondary'} onClick={() => dispatch(incrementCartItem(invoice))}>
                                       <Plus />
                                    </Button>
                                 </div>
                              </div>


                           </div>



                        </div>)
                     )}
                  </div>
               </SheetDescription>
            </SheetHeader>
            <SheetFooter>

               <div className='flex justify-between normal'><h1>Included VAT</h1><h1>$ {calculationResult?.totalIncludedVat}</h1></div>
               <div className='flex justify-between font-bold'><h1>Sub Amount</h1><h1>$ {calculationResult?.subTotalPrice}</h1></div>
               <div className='flex justify-between font-semibold'><h1>Total Vat</h1><h1>$ {calculationResult?.totalExcludedVat}</h1></div>
               <Separator />
               <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {calculationResult?.subtotal_withVAT}</h1></div>

               <Button onClick={() => {
                  setOpen(false)
                  router.push(`/cart/1`)
               }} variant={"default"} className='mt-5 w-full cursor-pointer'>CHECKOUT</Button>


            </SheetFooter>
         </SheetContent>
      </Sheet>

   )
}

export default CartDrawer
