"use client"
import React, { useEffect, useRef, useState } from 'react'
import FilterDrawer from './_components/_others/filter-drawer';
import FilterSideBar2 from './_components/_others/filter-sidebar2';
import clsx from "clsx";
import { Button } from '@/components/ui/button';
import FilterDropdown from './_components/_others/filter-dropdown';
import { get_all_products, get_all_filters, get_all_categories } from '@/actions/productActions';
import { useQuery } from '@tanstack/react-query';
import CustomPagination from '@/components/custom-pagination';
import { useSearchParams } from 'next/navigation';
import { Columns2, Columns3, Columns4 } from 'lucide-react';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import CardComponent from './_components/CardComponent';
import { pushViewItemList } from '@/lib/gtm';


function Shop2(category: any) {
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
const pushedProduct=products?.data?.map((item:any)=>{
      return {
         id: item.id,
         name: item.title,
         price: item.selling_price,
         brand: item.brand?.title,   
         vat: item.vat ,
         discount: item.discount ,

      }
  }) 
    useEffect(() => {
    {!isLoading && pushViewItemList(
      products?.category?.id,
      products?.category?.title,
      pushedProduct,
      
    )};
  }, [pushedProduct?.category?.id, pushedProduct?.category?.title, pushedProduct]);

   const { data: filters, isLoading: filtersIsLoading } = useQuery({
      queryKey: ['getAllFilters', { category: category, brand: brand }],
      queryFn: get_all_filters,
   });

   // if(isLoading || filtersIsLoading) return null;

   return (
      <div className='bg-white  w-full  '>
         <div className='flex flex-row items-start gap w-full justify-between '>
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
         {/* <div className='lg:flex flex-col items-end hidden md:flex  xl:visible gap w-full justify-end my-4'>
            {!filtersIsLoading && <FilterDropdown filters={filters} showCategory={true} category={category} />}
         </div> */}

         <section className='w-full flex md:flex-row flex-col mb-10  gap-10 component-gap'>
            {/* for large devices  */}
            <div className='md:w-1/5 hidden md:flex flex-col lg:p-4 '>
               {!filtersIsLoading && <FilterSideBar2 filters={filters} showCategory={true} category={category} />}
            </div>
            {/* for small devices  */}

            <div className='md:w-5/5'>
               <div className={clsx("h-fit grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
                  `${gridClasses[gridNum]}`)}>
                  {
                     !isLoading && products?.data?.map((item: any) => {
                        // return <BasicCard key={item.id} item={item} />
                        return <CardComponent key={item?.id} item={item} />
                     })
                  }
               </div>
               <CustomPagination data={products} isLoading={isLoading} />
            </div>
         </section>


      </div>
   )
}

export default Shop2