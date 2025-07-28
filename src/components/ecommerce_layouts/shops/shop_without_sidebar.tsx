"use client"
import React, { useEffect, useRef, useState } from 'react'
import SliderCard from './_components/slider-card';
import { get_all_filters, get_all_products, getAllProducts } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import CustomPagination from '@/components/custom-pagination';
import { useSearchParams } from 'next/navigation';
import clsx from "clsx";
import { Columns2, Columns3, Columns4 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FilterDrawer from './_components/_others/filter-drawer';
import FilterDropdown from './_components/_others/filter-dropdown';
import BasicCard from './_components/basic-card';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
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
   console.log(gridNum)
   const gridClasses: Record<number, string> = {
      2: "xl:grid-cols-2",
      3: "xl:grid-cols-3",
      4: "xl:grid-cols-4",
      6: "xl:grid-cols-6",
   };
   console.log(gridClasses[gridNum])
   const { data: products, isLoading } = useQuery({
      queryKey: ['getAllProducts', { page: page, pageSize: pageSize, category: category, brand: brand, attributeArray: attributeArray, min: min, max: max }],
      queryFn: get_all_products,
   });

   console.log(products)
   const { data: filters, isLoading: filtersIsLoading } = useQuery({
      queryKey: ['getAllFilters', { category: category, brand: brand }],
      queryFn: get_all_filters,
   });

   return (
      <div className='bg-white  w-full  '>
         <div className=' flex flex-row items-start gap w-full justify-between '>
            <Breadcrumbs
               routeArray={[
                  { label: 'Shop', href: '/shop' },
               ]}
            />
            <div className=' hidden lg:flex  xl:visible'>
               {
                  [2, 3, 4].map((num, ind) => (
                     <Button className='cursor-pointer ml-2' onClick={() => setGridNum(num)} variant={'secondary'} key={ind}>
                        {num == 2 ? <Columns2 size={16} /> : null}
                        {num == 3 ? <Columns3 size={16} /> : null}
                        {num == 4 ? <Columns4 size={16} /> : null}
                     </Button>
                  ))
               }
            </div>
            <div className=' md:hidden  lg:p-4'>
               {!filtersIsLoading && <FilterDrawer filters={filters} showCategory={true} category={category} />}
            </div>
         </div>

         {!filtersIsLoading && <FilterDropdown filters={filters} showCategory={true} category={category} />}





         <div className='md:w-5/5 component-gap'>
            <div className={clsx("h-fit grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
               `${gridClasses[gridNum]}`)}>
               {
                  !isLoading && products?.data?.map((item: any) => {
                     // return <BasicCard key={item.id} item={item} />
                     return <BasicCard key={item?.id} item={item} />
                  })
               }
            </div>
            <CustomPagination data={products} isLoading={isLoading} />
         </div>

      </div>
   )
}

export default Shop1