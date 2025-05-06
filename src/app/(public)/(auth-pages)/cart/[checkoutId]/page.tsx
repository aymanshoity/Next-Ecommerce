"use client"
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef, useState } from 'react'
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useForm, SubmitHandler, Controller } from "react-hook-form"
type Props = {}

function CartCheckout({ }: Props) {
   const [borderColor, setBorderColor] = useState("border-gray-300")
   const [itemIndex, setItemIndex] = useState(0);
   const checkoutInfo = useRef({

   })
   const {
      register,
      handleSubmit,
      watch, control,
      formState: { errors },
   } = useForm<Inputs>()
   const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)
   return (
      <div className='w-[85%] mx-auto my-24'>
         <div className='flex items-center justify-between '>
            <h1 className='text-2xl  font-semibold mb-10'>Cart Checkout</h1>
            <Link href='/shop'>
               <Button variant={"outline"} className='cursor-pointer'><ArrowLeft /> Continue Shopping</Button>
            </Link>

         </div>
         <form onSubmit={handleSubmit(onSubmit)}>
            <div className=' flex  lg:flex-row flex-col  gap-5 items-start justify-between'>
               <div className='lg:w-[70%]  p-5 flex flex-col gap-5 border'>
                  {/* contact info */}
                  <div >
                     <h1 className='font-semibold text-lg'>CONTACT INFORMATION</h1>
                     <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 mt-5'>
                        <div>
                           <h1 className='text-sm mb-3'>Full Name: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Email: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Contact Number: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                     </div>
                  </div>
                  <hr />
                  {/* Shipping Info */}
                  <div >
                     <h1 className='font-semibold text-lg'>BILLING INFORMATION</h1>
                     <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 mt-5'>
                        <div className='col-span-3'>
                           <h1 className='text-sm mb-3'>Address Line : </h1>
                           <input type="text" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>District: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Country: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Postal Code: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Shipping Contact Number: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                     </div>
                  </div>
                  <hr />
                  {/* Shipping Info */}
                  <div >
                     <h1 className='font-semibold text-lg'>SHIPPING INFORMATION</h1>
                     <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 mt-5'>
                        <div className='col-span-3'>
                           <h1 className='text-sm mb-3'>Address Line : </h1>
                           <input type="text" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>District: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Country: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Postal Code: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                        <div>
                           <h1 className='text-sm mb-3'>Shipping Contact Number: </h1>
                           <input type="email" className='border w-full p-2 rounded-md' placeholder='Enter your email' />
                        </div>
                     </div>
                  </div>
                  <hr />
                  {/* Shipping Method */}
                  <div >
                     <h1 className='font-semibold text-lg'>SHIPPING METHOD</h1>
                     <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 mt-5'>
                        {
                           [1, 2, 3].map((item, idx) => (
                              <div key={idx} onClick={() => setItemIndex(idx)} className={`h-32
                            border rounded-md p-5 cursor-pointer ${itemIndex === idx ? 'border-red-600' :
                                    'border-gray-300'}`}>
                                 <h1 className='text-sm mb-3'>Email: </h1>

                              </div>
                           ))
                        }



                     </div>
                  </div>
                  <hr />
                  {/* Payment Method */}
                  <div >
                     <h1 className='font-semibold text-lg'>PAYMENT METHOD</h1>
                     <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 mt-5'>
                        <RadioGroup defaultValue="comfortable">
                           <div className="flex items-center space-x-2">
                              <RadioGroupItem value="default" id="r1" />
                              <Label htmlFor="r1">Cash on delivery(advanced payment 10%)</Label>
                           </div>
                           <div className="flex items-center space-x-2">
                              <RadioGroupItem value="comfortable" id="r2" />
                              <Label htmlFor="r2">Debit/Credit cards and mobile banking</Label>
                           </div>

                        </RadioGroup>
                     </div>
                  </div>


               </div>
               <div className='lg:w-[30%]  flex flex-col p-5 gap-5 border  shadow-md'>
                  <h1 className='font-semibold text-xl'>Order Summary</h1>
                  <div className='flex gap-5'>
                     <Image className='rounded-md' width={100} height={150} src='/product_image/bag.png' alt='dress' />
                     <div>
                        <h1>Bag</h1>
                        <h1>Bag</h1>
                        <h1>Black</h1>
                        <h1>BDT 1300 </h1>
                     </div>

                  </div>
                  <hr />
                  <div className='flex flex-col gap-2'>
                     <div className='flex justify-between'><h1>SubTotal</h1><h1>3200 BDT</h1></div>
                     <div className='flex justify-between'><h1>Vat Included</h1><h1>2100 BDT</h1></div>
                     <div className='flex justify-between'><h1>Discounted Amount</h1><h1>2100 BDT</h1></div>
                  </div>
                  <hr />
                  <div className='flex flex-col gap-2'>
                     <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>2100 BDT</h1></div>
                     <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>2100 BDT</h1></div>
                     <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>2100 BDT</h1></div>
                  </div>
                  <hr />
                  <div className="flex items-center space-x-2">
                     <Checkbox id="terms" />
                     <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                     >
                        I have read and agreed to the website's terms and condition, privacy policy and return policies
                     </label>
                  </div>


                  <Button type='submit' variant={"default"} className='w-full cursor-pointer'>Confirm Order</Button>
               </div>
            </div>
         </form>


      </div>
   )
}

export default CartCheckout