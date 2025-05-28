"use client"
import React, { useEffect, useRef, useState } from 'react'
import SliderCard from './_components/slider-card';
import { get_all_products, getAllProducts } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import CustomPagination from '@/components/custom-pagination';
import { useSearchParams } from 'next/navigation';

function Shop1() {
   const [reload, setReload] = useState<boolean>(true);
   const searchParamss = useSearchParams();
     // console.log(searchParamss.get('page'))
     const page = searchParamss.get('page') ? Number(searchParamss.get('page')) : 1;
     const pageSize = searchParamss.get('pageSize') ? Number(searchParamss.get('pageSize')) : 10;
     const category = searchParamss.get('category') ? String(searchParamss.get('category')) : "";
      const brand = searchParamss.get('brand') ? String(searchParamss.get('brand')) : "";

     const { data: products, isLoading  } = useQuery({ 
       queryKey: ['getAllProducts', { page: page, pageSize: pageSize, category: category, brand:brand }], 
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
         <CustomPagination data={products} isLoading={isLoading}/>
      </div>
   )
}

export default Shop1