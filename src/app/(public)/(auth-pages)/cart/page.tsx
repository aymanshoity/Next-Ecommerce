"use client"
import React, { use, useRef, useState } from 'react'
import { Rating } from "@smastrom/react-rating";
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

   const cart = useCartStore((state) => state.cart)
   const cartItemsCalculation = useCartStore((state) => state.calculationResult)
   const increment = useCartStore((state) => state.incrementCartItem)
   const decrement = useCartStore((state) => state.decrementCartItem)
   const removeItem = useCartStore((state) => state.removeFromCart)
   const [countTotal,setCountTotal]= useState<number>(
      cartItemsCalculation?.totalPrice ||0-cartItemsCalculation?.product_totalDiscount||0+cartItemsCalculation?.product_totalVat||0)
  console.log( cartItemsCalculation?.totalPrice-cartItemsCalculation?.product_totalDiscount+cartItemsCalculation?.product_totalVat)
   // discount
   const couponCode = "DISCOUNT10"
   const couponCodeInput = useRef(' ')
   const handleCouponValidation = () => {
      if (couponCodeInput.current === couponCode) {
         const couponDiscount = parseFloat(((cartItemsCalculation?.totalPrice - cartItemsCalculation?.product_totalDiscount + cartItemsCalculation?.product_totalVat) * 0.1).toFixed(2));
         console.log(couponDiscount)
          setCountTotal((cartItemsCalculation?.totalPrice - cartItemsCalculation?.product_totalDiscount + cartItemsCalculation?.product_totalVat) -couponDiscount)
         alert("Coupon code applied successfully")

      } else {
         alert("Invalid coupon code")
      }

   }



   return (

      <div className='w-[85%] mx-auto my-24'>
         <div className='flex md:flex-row flex-col md:items-start  justify-between '>
            <h1 className=' text-2xl  font-semibold mb-10'>My Shopping Cart</h1>
            <Link className=' flex justify-end mb-5' href='/shop'>
               <Button variant={"outline"} className='cursor-pointer'><ArrowLeft /> Continue Shopping</Button>
            </Link>

         </div>
         <div className=' flex  lg:flex-row flex-col  gap-5 items-start justify-between'>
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
                        <TableRow key={invoice.name}>
                           <TableCell>{invoice.name}</TableCell>
                           <TableCell>{invoice.price}</TableCell>
                           <TableCell>
                              <>
                                 <div className='flex items-center gap-3 justify-center'>
                                    <Button variant="ghost" onClick={() => decrement(invoice?.id)}>
                                       <Minus />
                                    </Button>
                                    <span>{invoice.quantity}</span>
                                    <Button variant="ghost" onClick={() => increment(invoice?.id)}>
                                       <Plus />
                                    </Button>
                                 </div>
                              </>
                           </TableCell>
                           <TableCell>{(invoice.quantity * invoice.price).toFixed(2)}</TableCell>
                           <TableCell className="text-center  mx-auto cursor-pointer ">
                              <Trash2 onClick={() => removeItem(invoice.id)} className='text-red-600 size-[16px]  mx-auto' />
                           </TableCell>
                        </TableRow>
                     ))}
                     {/* {cart.map((invoice, idx) => (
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
                     ))} */}
                  </TableBody>
                  <TableFooter>
                     <TableRow>
                        <TableCell className="text-center" colSpan={3}>Total</TableCell>
                        <TableCell className="text-center">${cartItemsCalculation?.totalPrice}</TableCell>
                     </TableRow>
                  </TableFooter>
               </Table>
            </div>
            <div className='lg:hidden w-full '>

               <hr />
               {invoices.map((invoice, idx) => (
                  <div key={idx} className='flex flex-row items-start gap-5 my-5 border-b-2 p-2'>

                     <Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src='/product_image/bag.png' alt='dress' />
                     <div className='flex-1 flex flex-col gap-2 w-full'>
                        <div className=' flex flex-row items-center justify-between w-full'>
                           <h1 className='font-semibold '>BackPack</h1> <Trash2 className='text-red-600 size-[20px]  cursor-pointer  ' />
                        </div>

                        <span className='text-gray-400 text-xs w-full flex gap-2'><h1>Color:</h1> | <h1>Item: {invoice.invoice}</h1></span>
                        {/* <span className='text-gray-400 text-xs w-full flex flex-row items-center gap-5'>Ratings:  <Rating className=''
                                       style={{ maxWidth: 60 }}
                                       value={4}
                                       readOnly
                                    /></span> */}
                        <div className='flex flex-col-reverse gap-3 w-full'>
                           <>
                              <span className='text-sm'>{getAmount(invoice.totalAmount, invoice.quantity)} </span>
                           </>

                           <div className='flex gap-2 items-center w-fit  justify-center '>
                              <Button size={'sm'} variant={'secondary'} onClick={() => handleQuantityChange(idx, 'dec')}>
                                 <Minus />
                              </Button>
                              <span className='text-sm text-black'>{invoice.quantity}</span>
                              <Button size={'sm'} variant={'secondary'} onClick={() => handleQuantityChange(idx, 'inc')}>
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
                  <div className='flex gap-5'>
                     <Input onChange={(e) => couponCodeInput.current = e.target.value} />
                     <Button onClick={handleCouponValidation} variant={"default"} className='cursor-pointer'>Apply</Button>
                  </div>
                  <div className='flex justify-between'><h1>SubTotal</h1><h1>$ {cartItemsCalculation?.totalPrice} </h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Vat Included</h1><h1>$ {cartItemsCalculation?.single_product_totalVat}</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{cartItemsCalculation?.single_product_totalDiscount}</h1></div>
                  <hr />
                  <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {cartItemsCalculation?.product_sum_without_delivery_charge}</h1></div>
                  <Link href={`/cart/${1}`}>
                     <Button variant={"default"} className='w-full cursor-pointer'>Checkout</Button>
                  </Link>
               </div>
               <div className='lg:hidden flex flex-col  gap-3'>


                  <div className='flex justify-between'><h1>SubTotal</h1><h1>{cartItemsCalculation?.totalPrice} $</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Vat Included</h1><h1>{cartItemsCalculation?.single_product_totalVat}</h1></div>
                  <hr />
                  <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{cartItemsCalculation?.single_product_totalDiscount}</h1></div>
                  <hr />
                  <div className='flex gap-10 '>
                     <Input className='w-[150px]' />
                     <Button variant={"secondary"} className='cursor-pointer'>Apply</Button>
                  </div>
                  <hr />
                  <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {cartItemsCalculation?.product_sum_without_delivery_charge}</h1></div>
                  <Link className='mt-5' href={`/cart/${1}`}>
                     <Button variant={"default"} className='w-full cursor-pointer'>CHECKOUT</Button>
                  </Link>
               </div>
            </div>
         </div>
      </div>

   )
}

export default CartPage
