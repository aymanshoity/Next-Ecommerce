"use client"
import React, { useEffect, useRef, useState } from 'react'
import SliderCard from './_components/slider-card';
import { get_all_products, getAllProducts } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import CustomPagination from '@/components/custom-pagination';
import { useSearchParams } from 'next/navigation';

function Shop1(category: any) {
   category = category.category
   const [gridNum, setGridNum] = useState(4)
   const searchParams = useSearchParams();
   const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
   const pageSize = searchParams.get('pageSize') ? Number(searchParams.get('pageSize')) : 12;
   const brand = searchParams.get('brand') ? String(searchParams.get('brand')) : "";
   const min = searchParams.get('min') ? Number(searchParams.get('min')) : 0;
   const max = searchParams.get('max') ? Number(searchParams.get('max')) : 999999999999999;
   const raw = searchParams.get('attribute');
   let attributeArray: any[] = raw ? raw.split(',') : [];
   const { data: products, isLoading } = useQuery({
      queryKey: ['getAllProducts', { page: page, pageSize: pageSize, category: category, brand: brand, attributeArray: attributeArray, min: min, max: max }],
      queryFn: get_all_products,
   });
   // useEffect(() => {
   //    getAllProducts(productprops.current)
   //       .then(result => {
   //           console.log(result)
   //          if(result.data){
   //             setProducts(result.data)
   //          }

   //       })

   // }, [reload])
   return (
      <div className='bg-white  '>


         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-10 gap-8'>
            {
               products?.data?.map((item: any) => {
                  console.log(item)
                  return <SliderCard key={item?.id} item={item} />
               })
            }
         </div>
         <CustomPagination data={products} isLoading={isLoading} />
      </div>
   )
}

export default Shop1