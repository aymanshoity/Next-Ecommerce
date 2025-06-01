"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState,useRef } from 'react'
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


function NewArrivalProducts() {
  const [hover, setHover] = useState<number | null>(null)
     const { data: homeproducts, isLoading  } = useQuery({ 
       queryKey: ['getAllProducts', { page: 1, pageSize: 12, category: ' ', brand: ' ' }], 
       queryFn: get_all_products,
    });
   
   return (
      <div className='w-[85%] mx-auto my-10 flex lg:flex-row flex-col gap-2'>
         <div className='lg:w-[30%] bg-gradient-to-b from-[#fce4ec] from-10% via-[#e8eaf6] via-50% to-[#eceff1] to-90% flex flex-col justify-center items-center'>
            <h1 className='my-5 text-2xl font-semibold'>New Innnn</h1>
            <p>See what we are bringing for you</p>
            <Link href={`/shop`}><Button className='mt-5 text-xl'>Shop Now</Button></Link>
         </div>
         
        <div className='lg:w-[70%] grid lg:grid-cols-4 md: md:grid-cols-2 grid-cols-1 gap-5'>
          {
                homeproducts?.data?.map((item) => 
                  (
                   <Link key={item.id} style={{width:'250'}} href={`/shop/${item.id}`}  className='border relative product_card hover:shadow-2xl'
                   onMouseEnter={() => setHover(item?.id)}
                   onMouseLeave={() => setHover(null)}
                   >

                      <Image
                       height={350} width={250}  style={{width:'100%'}}
                        loading="lazy" src={ hover === item?.id ? 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg': 'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg'}
                         alt='image1' 
                         className=''
                         />
                 

                      <div className='p-2 details bg-white'>
                         <span className=''>
                            <p className='my-2 text-xl font-semibold'>{item?.title}</p>
                            <p className=''>{item?.selling_price} $</p>
                         </span>
                         <Link href={`/shop/${item?.id}`}></Link>
                         <span className='flex justify-between cart'><span>Details</span><span>
                            {/* <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span> */}
                         </span></span>
                      </div>
                   </Link>
                   ))
               
             }
          
          
          
      
      </div>
      </div>
    )
}

export default NewArrivalProducts;