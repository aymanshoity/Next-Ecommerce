"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, } from 'react'
import { get_all_products } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import BasicCard from '@/components/ecommerce_layouts/shops/_components/basic-card';



type Product = {
   id: number;
   image: string;
   title: string;
   selling_price: number;
   // add other fields as needed
};


//console.log(products);


function NewArrivalProducts() {
   const [hover, setHover] = useState<number | null>(null)
   const { data: products, isLoading } = useQuery({
      queryKey: ['getAllProducts', {
         page: 1,
         pageSize: 12,
         category: '',
         brand: '',
         attributeArray: [],
         min: 0,
         max: 999999
      }],
      queryFn: get_all_products,
   });

   return (
      <div className='container-ecommerce my-20 flex  flex-col gap-5'>
         <div className=' bg-gradient-to-b from-[#fce4ec] from-10% via-[#e8eaf6] via-50% to-[#eceff1] to-90% flex flex-col justify-center items-center'>
            <h1 className='my-5  text-2xl  font-semibold'>NEW IN</h1>
            <p className='text-lg'>See what we are bringing for you</p>
            <Link href={`/shop`}><Button className='my-5  text-xl'>SHOP NOW</Button></Link>
         </div>

         <div className=' grid   lg:grid-cols-4 md: md:grid-cols-3 grid-cols-1 gap-5'>
            {
               products?.data?.map(( item :any) =>
               (
                  <BasicCard key={item?.id} item={item} />
               ))

            }




         </div>
      </div>
   )
}

export default NewArrivalProducts;