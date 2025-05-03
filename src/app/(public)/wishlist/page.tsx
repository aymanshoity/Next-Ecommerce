import React from 'react'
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
import { Trash2 } from 'lucide-react'
import Image from 'next/image';
import { Rating } from '@smastrom/react-rating';
import RelatedProduct from '@/components/ecommerce_layouts/product/components/relatedProducts';


const wishlist = [
   { id: 1, name: "MacBook Pro", price: 1999, availability: "In Stock" },
   { id: 2, name: "Sony WH-1000XM5 Headphones", price: 349, availability: "Out of Stock" },
   { id: 3, name: "iPhone 15 Pro", price: 999, availability: "In Stock" },
   { id: 4, name: "Kindle Paperwhite", price: 139, availability: "Limited Stock" },
   { id: 5, name: "Nintendo Switch", price: 299, availability: "In Stock" }
];




function Wishlist() {
   return (
      <div className='w-[85%] mx-auto mt-24'>
         <h1 className='text-2xl  font-semibold mb-10'>My Favorites</h1>
         <div className='border lg:block hidden'>
            <Table >
               <TableHeader>
                  <TableRow>
                     <TableHead className="text-center">Item</TableHead>
                     <TableHead className="text-center">Price</TableHead>
                     <TableHead className="text-center">Status</TableHead>
                     <TableHead className="text-center">Action</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody className='text-center'>
                  {wishlist.map((invoice, idx) => (
                     <TableRow key={invoice.id}>
                        <TableCell className='flex flex-row items-start gap-5 my-5 p-2'>
                           <Image className='rounded-sm' width={120} height={300} src='/product_image/bag.png' alt='dress' />
                           <p>{invoice.name}</p></TableCell>
                        <TableCell>{invoice.price}</TableCell>
                        <TableCell>{invoice.availability}</TableCell>

                        <TableCell className="text-center  mx-auto cursor-pointer flex gap-5">
                           <h1>Add to Cart</h1><Trash2 className='text-red-600 size-[16px]  mx-auto' />
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>

            </Table>
         </div>
         <div className='lg:hidden w-full '>
            {wishlist.map((invoice, idx) => (
               <div key={idx} className='flex flex-row items-start gap-5 my-5 border-b-2 p-2'>

                  <Image className='rounded-sm' width={120} height={300} src='/product_image/bag.png' alt='dress' />
                  <div className='flex-1 flex flex-col gap-2 w-full'>
                     <p className='font-semibold'>{invoice?.name} </p>
                     <span className='text-sm'>{invoice?.availability === "In Stock" && <p className='text-green-500'>{invoice?.availability}</p>} {invoice?.availability === "Out of Stock" && <p className='text-red-500'>{invoice?.availability}</p>} {invoice?.availability === "Limited Stock" && <p className='text-blue-500'>{invoice?.availability}</p>}</span>
                     <span className='text-gray-400 text-xs w-full flex gap-2'><h1>Color:</h1> | <h1>Item: {invoice.invoice}</h1></span>
                     <span className='text-gray-400 text-xs w-full flex flex-row items-center gap-5'>Ratings:  <Rating className=''
                        style={{ maxWidth: 60 }}
                        value={4}
                        readOnly
                     /></span>
                     <p className='text-sm'>{invoice?.price} BDT</p>
                     <div className=' flex flex-row items-center justify-between w-full'>
                        <h1 className=''>Add to Cart</h1> <Trash2 className='text-red-600 size-[20px]  cursor-pointer  ' />
                     </div>


                  </div>



               </div>)
            )}
         </div>
         <RelatedProduct />

      </div>

   )
}

export default Wishlist