"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { getAllProducts } from '@/actions/productActions';
import Link from 'next/link';
type Category = {
   id: number;
   title: string;
   slug: string;
   description: string;
   parent_id: number | null;
   createdAt?: string;
   updatedAt?: string;
   is_vat_included: boolean;
};

interface ImageData {
   id: number;
   product_id: number;
   attribute_variation_id: number;
   image: string;
   key: string;
   is_cover: boolean;
}

interface ProductProps {
   product: {
      id: number;
      title: string;
      slug: string;
      description: string;
      brand: string | null;
      brand_id: number | null;
      category: Category;
      category_id: number;
      images: ImageData[]; // or a more specific type if images are objects
      purchase_price: number;
      selling_price: number;
      discount: number;
      createdAt: string;
      updatedAt: string;
      variations: any[];
      is_vat_included: boolean;
      short_description: string
      long_description: string
   };
   
   id:number
}

function SideProducts({ product ,id}: ProductProps) {
   const [restProducts, setRestProducts] = useState<ProductProps["product"][]>([])
      // console.log(id,product)
   
      useEffect(()=>{
         getAllProducts()
         .then(result=>{
             console.log(result)
            if(result!==undefined || result !==null){
              return setRestProducts(result?.data?.filter((product: ProductProps["product"]) => product.id !== id))
            }
            
         })
      },[])
   return (
      <div className='flex flex-col items-start justify-start w-full px-5'>
         <p className='mb-5'>Best Selling </p>
         {restProducts?.map((item, index) => (
            <div key={index} className='w-full mb-5'>
               
               <div className='flex flex-row items-start justify-start gap-5'>

                  <Image width={100} height={200} className='border' src='/product_image/bag.png' alt="image" />
                  <div>
                     <p>{item?.title}</p>
                     <p>${item?.selling_price}</p>
                     <Link href={`/product/${item.id}`}><p>View Details</p></Link>
                  </div>
               </div>

            </div>

         ))}
      </div>
   )
}

export default SideProducts