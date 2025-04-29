"use client"
import React, { useRef, useState } from 'react'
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

// You can load this from props or server in real apps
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

function CartPage() {
   const totalPrice = useRef(0)
   const [invoices, setInvoices] = useState(
      initialInvoices.map((item) => ({ ...item, quantity: 1 }))
   )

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

   return (
      <div className='w-[85%] mx-auto '>
         <div className='flex items-center justify-between '>
            <h1 className='text-2xl  font-semibold mb-10'>My Shopping Cart</h1>
            <Link href='/shop'>
               <Button variant={"outline"} className='cursor-pointer'><ArrowLeft /> Continue Shopping</Button>
            </Link>

         </div>
         <div className=' flex  lg:flex-row flex-col  gap-5 items-start justify-between'>
            <div className='lg:w-[70%]  border'>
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
                     {invoices.map((invoice, idx) => (
                        <TableRow key={invoice.invoice}>
                           <TableCell>{invoice.invoice}</TableCell>
                           <TableCell>{invoice.totalAmount}</TableCell>
                           <TableCell>
                              <div className='flex items-center gap-3 justify-center'>
                                 <Button variant="ghost" onClick={() => handleQuantityChange(idx, 'dec')}>
                                    <Minus />
                                 </Button>
                                 <span>{invoice.quantity}</span>
                                 <Button variant="ghost" onClick={() => handleQuantityChange(idx, 'inc')}>
                                    <Plus />
                                 </Button>
                              </div>
                           </TableCell>
                           <TableCell>{getAmount(invoice.totalAmount, invoice.quantity)}</TableCell>
                           <TableCell className="text-center  mx-auto cursor-pointer ">
                              <Trash2 className='text-red-600 size-[16px]  mx-auto' />
                           </TableCell>
                        </TableRow>
                     ))}
                  </TableBody>
                  <TableFooter>
                     <TableRow>
                        <TableCell className="text-center" colSpan={3}>Total</TableCell>
                        <TableCell className="text-center">${getTotal().toFixed(2)}</TableCell>
                     </TableRow>
                  </TableFooter>
               </Table>
            </div>
            <div className='lg:w-[30%]  flex flex-col p-5 gap-5 border  shadow-md'>
               <h1 className='font-semibold text-xl'>Order Summary</h1>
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
               <Button variant={"default"} className='w-full cursor-pointer'>Checkout</Button>
               </Link>
            </div>
         </div>
      </div>

   )
}

export default CartPage
