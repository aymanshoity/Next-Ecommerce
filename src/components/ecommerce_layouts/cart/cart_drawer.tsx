"use client"
import React, { useRef, useState } from 'react'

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
import { Input } from 'antd';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { decrementCartItem, incrementCartItem, removeItemFromCart } from '@/redux/features/cart/cartSlice';

function CartDrawer() {
   const [open, setOpen] = useState(false);
   const totalPrice = useRef(0)
   const dispatch = useDispatch()
   const cart = useSelector((state: RootState) => state.cart.cart)
   const calculationResult = useSelector((state: RootState) => state.cart.calculationResult);
   const couponCode = "DISCOUNT10"
   const couponCodeInput = useRef(' ')
   // const handleCouponValidation = () => {
   //    if (couponCodeInput.current === couponCode) {
   //       const couponDiscount = parseFloat(((calculationResult?.totalPrice - calculationResult?.product_totalDiscount + calculationResult?.product_totalVat) * 0.1).toFixed(2));
   //       console.log(couponDiscount)
   //        setCountTotal((calculationResult?.totalPrice - calculationResult?.product_totalDiscount + calculationResult?.product_totalVat) -couponDiscount)
   //       alert("Coupon code applied successfully")

   //    } else {
   //       alert("Invalid coupon code")
   //    }

   // }
   return (


      <Sheet open={open} onOpenChange={setOpen}>
         <SheetTrigger className="relative ml-5 w-fit cursor-pointer rounded-full">
            <ShoppingCart onClick={() => setOpen(true)} className="size-5" />
            <span className="absolute -right-5 -top-4 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{cart.length}</span>

         </SheetTrigger>
         <SheetContent className='overflow-y-auto '>
            <SheetHeader>
               <SheetTitle className='text-lg'>My Cart</SheetTitle>
               <SheetDescription asChild >
                  <div>
                     {cart.map((invoice, idx) => (
                        <div key={idx} className='flex flex-row items-start gap-5 my-5 border-b-2 p-2'>

                           <Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src='/product_image/bag.png' alt='dress' />
                           <div className='flex-1 flex flex-col gap-2 w-full'>
                              <div className=' flex flex-row items-center justify-between w-full'>
                                 <h1 className='font-semibold '>{invoice.name}</h1> <Trash2 onClick={() => dispatch(removeItemFromCart(invoice))} className='text-red-600 size-[20px]  cursor-pointer  ' />
                              </div>

                              <span className='text-gray-400 text-xs w-full flex gap-2'><h1>Color:</h1> | <h1>Item: </h1></span>
                              {/* <span className='text-gray-400 text-xs w-full flex flex-row items-center gap-5'>Ratings:  <Rating className=''
                                                              style={{ maxWidth: 60 }}
                                                              value={4}
                                                              readOnly
                                                           /></span> */}
                              <div className='flex flex-col-reverse gap-3 w-full'>
                                 <>
                                    <span className='text-sm'>{(invoice.quantity * invoice.price).toFixed(2)} </span>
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
               <hr />
               <div className=' flex flex-col p-5 gap-5 text-sm '>
                  <h1 className=''>Order Summary</h1>
               
                 <div className=' flex flex-col  gap-3'>


                  <div className='flex justify-between'><h1>SubTotal</h1><h1>{calculationResult?.totalPrice} $</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Vat Included</h1><h1>{calculationResult?.single_product_totalVat}</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{calculationResult?.single_product_totalDiscount}</h1></div>
                  <hr />
                     <div className='flex gap-5'>
                     <Input />
                     <Button variant={"default"} className='cursor-pointer'>Apply</Button>

                  </div>
                  <hr />
                  <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {calculationResult?.product_sum_without_delivery_charge}</h1></div>
                  <Link className='mt-5' href={`/cart/${1}`}>
                     <Button onClick={() => setOpen(false)} variant={"default"} className='w-full cursor-pointer'>CHECKOUT</Button>
                  </Link>
               </div>
               </div>
            </SheetFooter>
         </SheetContent>
      </Sheet>

   )
}

export default CartDrawer
