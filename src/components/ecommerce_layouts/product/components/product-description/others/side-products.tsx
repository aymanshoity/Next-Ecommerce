"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { getAllProducts } from '@/actions/productActions/productActions';
import Link from 'next/link';
type ItemIdProps = {
  id: number;
};



type Product = {
  id: number;
  image: string;
  title: string;
  selling_price: number;
  // add other fields as needed
};

function SideProducts({id}:ItemIdProps) {
   const [restProducts,setRestProducts]=useState<Product[]>([])
      // console.log(id)
   
      useEffect(()=>{
         getAllProducts()
         .then(result=>{
            // console.log(result)
            if(result!==undefined || result !==null){
              return  setRestProducts(result?.data?.filter((product: Product)=> product.id !== id))
            }
         })
      },[])
   return (
      <div className='flex flex-col items-start justify-start w-full px-5'>
         <p className='mb-5'>Best Selling </p>
         {restProducts.slice(0,5).map((item, index) => (
            <div key={index} className='w-full mb-5'>
               
               <div className='flex flex-row items-center justify-start gap-5'>

                  <Image width={100} height={150} src={item.image} alt="image" />
                  <div>
                     <p>{item?.title}</p>
                     <p>${item?.selling_price}</p>
                     <Link href={`/shop/${item.id}`}><p>View Details</p></Link>
                  </div>
               </div>

            </div>

         ))}
      </div>
   )
}

export default SideProducts