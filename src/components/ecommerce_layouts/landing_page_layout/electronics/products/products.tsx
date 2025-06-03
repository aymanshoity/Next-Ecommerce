"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, useRef } from 'react'
import { ChartNoAxesColumnDecreasing, Heart } from 'lucide-react';
import { get_all_products, getAllProducts } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';




type Product = {
   id: number;
   image: string;
   title: string;
   selling_price: number;
   // add other fields as needed
};


//console.log(products);


function TechProducts() {
   const [hover, setHover] = useState<number | null>(null)
   const { data: homeproducts, isLoading } = useQuery({
      queryKey: ['getAllProducts', { page: 1, pageSize: 12, category: ' ', brand: ' ' }],
      queryFn: get_all_products,
   });

   return (
      <div className='container my-10 '>
         
         <h1 className='my-5 text-2xl font-semibold'>Featured</h1>
         {/* <Separator className="my-4 bg-zinc-300" /> */}
         <div className='w-full grid lg:grid-cols-4 md: md:grid-cols-2 grid-cols-1 gap-5'>
            {
               homeproducts?.data?.map((item) =>
               (
                  <Link key={item.id} style={{ width: '250' }} href={`/shop/${item.id}`} className=' border-zinc-200 relative product_card hover:shadow-2xl'
                     onMouseEnter={() => setHover(item?.id)}
                     onMouseLeave={() => setHover(null)}
                  >

                     <Image
                        height={350} width={250} style={{ width: '100%' }}
                        loading="lazy" src={hover === item?.id ? 'https://i.ibb.co/84LcB2TF/ryzen-7-7700-01-200x200.webp' : 'https://i.ibb.co/C3YtTNXk/alpha-a6400-1-200x200.jpg'}
                        alt='image1'
                        className='p-8'
                     />


                     <div className='pt-5 details bg-white'>
                        <span className='flex flex-col items-start ml-4 gap-2'>
                           <p className=' '>{item?.title}</p>
                           <p className='text-sm'>{item?.selling_price} $</p>
                        </span>
                        <Link href={`/shop/${item?.id}`}> <span className='cart ml-4' >Product Details</span></Link>
                     </div>
                  </Link>
               ))

            }




         </div>
      </div>
   )
}

export default TechProducts;