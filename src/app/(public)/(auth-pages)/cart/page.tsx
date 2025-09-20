"use client"
import React, { use, useEffect, useRef, useState } from 'react'
import { RootState } from '@/redux/store';
import {
   Table,
   TableBody,
   TableCaption,
   TableCell,
   TableFooter,
   TableHead,
   TableHeader,
   TableRow,
} from "@/components/ui/table"
import { Button } from '@/components/ui/button'
import { ArrowLeft, Minus, Plus, Trash2, X } from 'lucide-react'
import { Input } from 'antd'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore } from '@/store/cart_store';
import { count } from 'console';
import { useDispatch, useSelector } from 'react-redux';
import { decrementCartItem, incrementCartItem, removeItemFromCart } from '@/redux/features/cart/cartSlice';
import store from '@/redux/store';
import { useRouter } from 'next/navigation';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { pushCartViewItemList, pushRemoveCartItem } from '@/lib/gtm';


function CartPage() {
   const router = useRouter()
   const totalPrice = useRef(0)
   const dispatch = useDispatch()
   const cart = useSelector((state: RootState) => state.cart.cart)
   console.log(cart)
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
   return (

      <div className='w-full component-gap '>

         <div className='flex flex-row  items-start   justify-between '>
            <Breadcrumbs
               routeArray={[
                  { label: 'Cart', href: `/cart` },
               ]}
            />
            <Link className=' flex justify-end ' href='/shop'>
               <Button variant={"outline"} className='cursor-pointer'><ArrowLeft /> Continue Shopping</Button>
            </Link>

         </div>
         <div className='component-gap border flex  lg:flex-row flex-col  gap-5 items-start justify-between'>
            {/* table */}
            <div className='lg:w-[70%]  border hidden lg:block'>
               <Table >
                  <TableHeader>
                     <TableRow>
                        <TableHead className="text-center">Item</TableHead>
                        <TableHead className="text-center">Price</TableHead>
                        <TableHead className="text-center">Quantity</TableHead>
                        <TableHead className="text-center">Amount</TableHead>
                        <TableHead className="text-center">Action</TableHead>
                     </TableRow>
                  </TableHeader>
                  <TableBody className='text-center'>
                     {cart.map((invoice, idx) => (
                        <TableRow key={idx}>
                           <TableCell>{invoice.name}</TableCell>
                           <TableCell>{invoice.price}</TableCell>
                           <TableCell>
                              <>
                                 <div className='flex items-center gap-3 justify-center'>
                                    <Button className='cursor-pointer' variant="ghost" onClick={() => dispatch(decrementCartItem(invoice))}>
                                       <Minus />
                                    </Button>
                                    <span>{invoice.quantity}</span>
                                    <Button className='cursor-pointer' variant="ghost" onClick={() => dispatch(incrementCartItem(invoice))}>
                                       <Plus />
                                    </Button>
                                 </div>
                              </>
                           </TableCell>
                           <TableCell>{(invoice.quantity * invoice.price).toFixed(2)}</TableCell>
                           <TableCell className="text-center  mx-auto cursor-pointer ">
                              <Trash2 onClick={() => {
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
                                                               }} className='text-red-600 size-[16px]  mx-auto' />
                           </TableCell>
                        </TableRow>
                     ))}

                  </TableBody>
                  <TableFooter>
                     <TableRow>
                        <TableCell className="text-center" colSpan={3}>Total</TableCell>
                        <TableCell className="text-center">${calculationResult?.subTotalPrice}</TableCell>
                     </TableRow>
                  </TableFooter>
               </Table>
            </div>
            <div className='lg:hidden w-full '>

               <hr />
               {cart.map((invoice, idx) => (
                  <div key={idx} className='flex flex-row items-start gap-5 my-5 border-b-2 p-2'>

                     <Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src={invoice?.image} alt='dress' />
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
            <div className='lg:w-[30%] w-full '>
               <div className='hidden lg:flex flex-col p-5 gap-5 border  shadow-md'>
                  <h1 className='font-semibold text-xl'>Order Summary</h1>

                  <div className='flex justify-between'><h1>SubTotal</h1><h1>$ {calculationResult?.subTotalPrice} </h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Vat Included</h1><h1>$ {calculationResult?.totalIncludedVat}</h1></div>
                  <div className='flex justify-between'><h1>Vat Excluded</h1><h1>$ {calculationResult?.totalExcludedVat}</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{calculationResult?.couponDiscount_productTotalDiscount}</h1></div>
                  <hr />
                  <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge}</h1></div>
                  <Link href={`/cart/${1}`}>
                     <Button variant={"default"} className='w-full cursor-pointer'>Checkout</Button>
                  </Link>
               </div>
               <div className='lg:hidden flex flex-col  gap-3'>


                  <h1 className='font-semibold text-xl'>Order Summary</h1>

                  <div className='flex justify-between'><h1>SubTotal</h1><h1>$ {calculationResult?.subTotalPrice} </h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Vat Included</h1><h1>$ {calculationResult?.totalIncludedVat}</h1></div>
                  <div className='flex justify-between'><h1>Vat Excluded</h1><h1>$ {calculationResult?.totalExcludedVat}</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{calculationResult?.couponDiscount_productTotalDiscount}</h1></div>
                  <hr />
                  <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge}</h1></div>

                  <Button onClick={() => router.push(`/cart/1`)} variant={"default"} className='w-full cursor-pointer'>CHECKOUT</Button>

               </div>
            </div>
         </div>
      </div>

   )
}

export default CartPage