"use client"
import React, { useEffect, useRef, useState } from 'react'
// import CategoryBox from './_components/_others/category-box';
// import FilterSideBar from './_components/_others/filter-sidebar';
import FilterDrawer from './_components/_others/filter-drawer';
import FilterSideBar2 from './_components/_others/filter-sidebar2';
import clsx from "clsx";
// import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
// import FilterDropdown from './_components/_others/filter-dropdown';
// import BasicCard from './_components/basic-card';
import SliderCard from './_components/slider-card';
import BasicCard from './_components/basic-card';
import FilterDropdown from './_components/_others/filter-dropdown';
import { get_all_products, get_all_filters, get_all_categories } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import CustomPagination from '@/components/custom-pagination';
import { useSearchParams } from 'next/navigation';



const categories = [
   {
      value: "everything",
      label: "everything",
   },
   {
      value: "best selling",
      label: "best selling",
   },
   {
      value: "Top",
      label: "Top",
   },

]
function Shop2() {
   const [gridNum, setGridNum] = useState(4)
   const searchParams = useSearchParams();
   const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
   const pageSize = searchParams.get('pageSize') ? Number(searchParams.get('pageSize')) : 20;
   const category = searchParams.get('category') ? String(searchParams.get('category')) : "";
   const brand = searchParams.get('brand') ? String(searchParams.get('brand')) : "";
   const raw = searchParams.get('attribute');
   let attributeArray: any[] = raw ? raw.split(',') : [];

   
   const gridClasses: Record<number, string> = {
      2: "xl:grid-cols-2",
      3: "xl:grid-cols-3",
      4: "xl:grid-cols-4",
   };

    const { data: products, isLoading  } = useQuery({ 
       queryKey: ['getAllProducts', { page: page, pageSize: pageSize, category: category, brand:brand, attributeArray:attributeArray }], 
       queryFn: get_all_products,
    });

    const { data: filters, isLoading: filtersIsLoading  } = useQuery({ 
       queryKey: ['getAllFilters', {category: category, brand:brand }], 
       queryFn: get_all_filters,
    });

   //  console.log(categories)
   
   // useEffect(()=>{
   //    getAllProducts(productprops.current)
   //    .then(result=>{
   //       console.log(result)
   //       if(result.data){
   //             setProducts(result.data)
   //          }
        
   //    })

   // },[reload])
   return (
      <div className='bg-white my-10 w-full  '>
       

         {/* <div className='flex flex-row items-center gap-4 w-full justify-end my-10'>
         
            {
               [2,3, 4 ].map((num, ind) => (
                  <Button className='cursor-pointer ' onClick={() => setGridNum(num)} variant={'default'} key={ind}>{num}</Button>
               ))
            }
          
         
           <FilterDropdown />
         </div> */}
         <section className='w-full flex md:flex-row flex-col mb-10  gap-10'>
            <div className='md:w-1/5 hidden md:flex flex-col lg:p-4 '>
               {!filtersIsLoading && <FilterSideBar2 filters={filters} />}
            </div>
            {/* <div className=' md:hidden lg:p-4'>
               <FilterDrawer />
            </div> */}
            <div className={clsx("md:w-4/5  h-fit  grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
               `${gridClasses[gridNum]}`)}>
               {
                  products?.data?.map((item: any) => {
                     return <BasicCard key={item.id} item={item} />
                     // return <SliderCard key={item?.id} item={item} />
                  })
               }

            </div>
         </section>
         <CustomPagination data={products} isLoading={isLoading}/>

      </div>
   )
}

export default Shop2