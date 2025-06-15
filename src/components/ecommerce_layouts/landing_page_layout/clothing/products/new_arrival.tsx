"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, } from 'react'
import { get_all_products } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';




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
   const { data: homeproducts, isLoading } = useQuery({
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
      <div className='container my-10 flex lg:flex-row flex-col gap-5'>
         <div className='lg:w-[30%] bg-gradient-to-b from-[#fce4ec] from-10% via-[#e8eaf6] via-50% to-[#eceff1] to-90% flex flex-col justify-center items-center'>
            <h1 className='my-5 text-2xl font-semibold'>New Innnn</h1>
            <p>See what we are bringing for you</p>
            <Link href={`/shop`}><Button className='mt-5 text-xl'>Shop Now</Button></Link>
         </div>

         <div className='lg:w-[70%] grid lg:grid-cols-3 md: md:grid-cols-2 grid-cols-1 gap-5'>
            {
               homeproducts?.data?.map(( item : Product) =>
               (
                  <div key={item?.id} style={{ width: '250' }} className='border relative product_card hover:shadow-2xl'
                     onMouseEnter={() => setHover(item?.id)}
                     onMouseLeave={() => setHover(null)}
                  >
                     <Link href={`/shop/${item?.id}`}>
                        <Image
                           height={350} width={250} style={{ width: '100%' }}
                           loading="lazy" src={hover === item?.id ? 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg' : 'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg'}
                           alt='image1'
                           className=''
                        />
                     </Link>

                     <div className='pt-5 details bg-white'>
                        <span className='flex flex-col items-start ml-4 gap-2'>
                           <p className=' '>{item?.title}</p>
                           <p className='text-sm'>{item?.selling_price} $</p>
                        </span>
                        <Link href={`/shop/${item?.id}`}> <span className='cart ml-4' >Product Details</span></Link>
                     </div>
                  </div>
               ))

            }




         </div>
      </div>
   )
}

export default NewArrivalProducts;