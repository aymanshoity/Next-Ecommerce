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
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
const initialInvoices = [
   {
      invoice: "INV001",
      paymentStatus: "Paid",
      totalAmount: "$250.00",
      paymentMethod: "Credit Card",
   },
   {
      invoice: "INV002",
      paymentStatus: "Pending",
      totalAmount: "$150.00",
      paymentMethod: "PayPal",
   },
   // ... more items
]
function CartDrawer() {
   const [open, setOpen] = useState(false);
   const totalPrice = useRef(0)
   const [invoices, setInvoices] = useState(
      initialInvoices.map((item) => ({ ...item, quantity: 1 }))
   )

   console.log(invoices)

   const handleQuantityChange = (index: number, type: 'inc' | 'dec') => {
      setInvoices((prev) =>
         prev.map((item, idx) => {
            if (idx === index) {
               const newQty = type === 'inc' ? item.quantity + 1 : Math.max(1, item.quantity - 1)
               return { ...item, quantity: newQty }
            }
            return item
         })
      )
   }

   const getAmount = (price: string, quantity: number) => {
      const amount = parseFloat(price.replace(/[^0-9.]/g, ''))
      return `$${(amount * quantity).toFixed(2)}`
   }

   const getTotal = () => {
      return invoices.reduce((sum, item) => {
         const price = parseFloat(item.totalAmount.replace(/[^0-9.]/g, ''))
         return sum + price * item.quantity
      }, 0)
   }
const cart = useSelector((state:RootState) =>state.cart.cart)
   return (
      

         <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="relative ml-5 w-fit cursor-pointer rounded-full">
               <ShoppingCart onClick={()=>setOpen(true)} className="size-5" />
               <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{cart.length}</span>

            </SheetTrigger>
            <SheetContent className='overflow-y-auto '>
               <SheetHeader>
                  <SheetTitle className='text-lg'>My Cart</SheetTitle>
                  <SheetDescription asChild >
                     <div>
                        {invoices.map((invoice, idx) => (
                           <div key={idx} className='flex justify-between my-10 border rounded-md p-2'>
                              <div className='flex gap-5 '>
                                 <Image className='rounded-md' width={100} height={150} src='/product_image/bag.png' alt='dress' />
                                 <div>
                                    <h1 className='font-semibold'>BackPack</h1>
                                    <h1 className=''>Bags</h1>
                                    <h1 className='font-semibold'>Price: 1300 BDT</h1>
                                    <div className='flex items-center gap-3 justify-center'>
                                       <Button variant="ghost" onClick={() => handleQuantityChange(idx, 'dec')}>
                                          <Minus />
                                       </Button>
                                       <span className='text-black'>{invoice.quantity}</span>
                                       <Button variant="ghost" onClick={() => handleQuantityChange(idx, 'inc')}>
                                          <Plus />
                                       </Button>
                                    </div>
                                 </div>

                              </div>
                              <div className='flex flex-col items-center justify-center cursor-pointer'>
                                 <Trash2 className='text-red-600 size-[16px]  mx-auto' />
                              </div>

                           </div>)
                        )}
                     </div>
                  </SheetDescription>
               </SheetHeader>
               <SheetFooter>
                  <hr />
                  <div className=' flex flex-col p-5 gap-5 text-sm shadow-md'>
                     <h1 className=''>Order Summary</h1>
                     <div className='flex gap-5'>
                        <Input />
                        <Button variant={"default"} className='cursor-pointer'>Apply</Button>

                     </div>
                     <div className='flex justify-between'><h1>SubTotal</h1><h1>{getTotal().toFixed(2)} BDT</h1></div>
                     <hr />
                     <div className='flex justify-between'><h1>Vat Included</h1><h1>2100 BDT</h1></div>
                     <hr />
                     <div className='flex justify-between'><h1>Discounted Amount</h1><h1>2100 BDT</h1></div>
                     <hr />
                     <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>2100 BDT</h1></div>
                     <Link href={`/cart/${1}`}>
                        <Button onClick={()=>setOpen(false)}  variant={"default"} className='w-full cursor-pointer'>Checkout</Button>
                     </Link>
                  </div>
               </SheetFooter>
            </SheetContent>
         </Sheet>
     
   )
}

export default CartDrawer
