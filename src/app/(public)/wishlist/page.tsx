"use client"
import React, { use, useRef, useState } from 'react'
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
import Link from 'next/link'
import Image from 'next/image'
import { useDispatch, useSelector } from 'react-redux';
import { removeItemFromWishBucket } from '@/redux/features/wishList/wishListSlice';
import { Separator } from '@/components/ui/separator';



function WishList() {
   const dispatch = useDispatch()
   const wishList = useSelector((state: RootState) => state.wishList.wishBucket)

   return (

      <div className='container my-24'>
         <div className='flex md:flex-row flex-col md:items-start  justify-between '>
            <h1 className=' text-2xl  font-semibold mb-10'>My Fav Bucket</h1>
            <Link className=' flex justify-end mb-5' href='/shop'>
               <Button variant={"outline"} className='cursor-pointer'><ArrowLeft /> Continue Shopping</Button>
            </Link>

         </div>
         <div className=' flex  lg:flex-row flex-col  gap-5 items-start justify-between'>
            {/* table */}
            <div className='lg:w-full border hidden lg:block'>
               <Table className=''>
                  <TableHeader className='px-10'>
                     <TableRow >

                        <TableHead className="">Item</TableHead>
                        <TableHead className="">Price</TableHead>
                        <TableHead className="">Availability</TableHead>
                        <TableHead className="text-center">Action</TableHead>
                     </TableRow>
                  </TableHeader>
                  <TableBody className=''>
                     {wishList.map((invoice, idx) => (
                        <TableRow key={idx}>
                           <TableCell className='flex gap-5 h-[200px]'>
                              <div><Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src={invoice?.image} alt='dress' /></div>
                              <div className=' w-[150px] '>
                                 <p className="whitespace-normal break-words">{invoice.name}</p>
                                 <span className='text-gray-400 text-xs w-full flex gap-2 my-4'><h1>Color:</h1> | <h1>Item: </h1></span>
                                 <span className='text-xl'>{invoice.price} BDT</span>
                              </div>

                           </TableCell>
                           <TableCell>{invoice.price}</TableCell>

                           <TableCell>{(invoice.quantity >= 1) ? <span className='text-green-600'>Available</span> : <span className='text-red-600'>Stock Out</span>}</TableCell>
                           <TableCell className=" my-auto  ">
                              <div className='flex items-center justify-evenly'>
                                 <h1 className='cursor-pointer'>Add to Cart</h1>
                                 <Trash2 onClick={() => dispatch(removeItemFromWishBucket(invoice))} className='cursor-pointer  text-red-600 size-[16px]  mx-auto' />
                              </div>
                           </TableCell>
                        </TableRow>
                     ))}

                  </TableBody>

               </Table>
            </div>
            <div className='lg:hidden w-full '>

               {wishList.map((invoice, idx) => (
                  <div key={idx} className='flex flex-row items-start gap-5 my-5 border-b-2 p-2'>

                    <div><Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src={invoice?.image} alt='dress' /></div>
                     <div className='flex-1 flex flex-col gap-2 w-full'>
                        <div className=' flex flex-row items-center justify-between w-full '>
                           <h1 className='font-semibold md:w-[250px] w-[150px]'>{invoice.name}</h1> <Trash2 onClick={() => dispatch(removeItemFromWishBucket(invoice))} className='text-red-600 size-[20px]  cursor-pointer  ' />

                        </div>


                        <span className='text-gray-400 text-xs w-full flex gap-2'><h1>Color:</h1> | <h1>Item: </h1></span>
                        <span className='text-xl'>${invoice.price} </span>



                     </div>



                  </div>)
               )}

            </div>
            {/* <div className='lg:w-[30%] w-full '>
               <div className='hidden lg:flex flex-col p-5 gap-5 border  shadow-md'>
                  <h1 className='font-semibold text-xl'>Order Summary</h1>
                 
               </div>
               <div className='lg:hidden flex flex-col  gap-3'>


                 
               </div>
            </div> */}
         </div>
      </div>

   )
}

export default WishList
