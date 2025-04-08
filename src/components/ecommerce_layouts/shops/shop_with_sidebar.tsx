"use client"
import React, { useState } from 'react'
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

const products = [
   {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
   },
   {
      id: 2,
      name: "Smartwatch",
      price: 149.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
   },
   {
      id: 3,
      name: "Gaming Mouse",
      price: 49.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
   },
   {
      id: 4,
      name: "Mechanical Keyboard",
      price: 89.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
   {
      id: 5,
      name: "4K Monitor",
      price: 299.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
   },
   {
      id: 6,
      name: "Bluetooth Speaker",
      price: 79.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
   },
   {
      id: 7,
      name: "Portable SSD",
      price: 129.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
   },
   {
      id: 8,
      name: "Smartphone",
      price: 699.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
];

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
   console.log(gridNum)
   const gridClasses: Record<number, string> = {
      2: "xl:grid-cols-2",
      3: "xl:grid-cols-3",
      4: "xl:grid-cols-4",
   };
   return (
      <div className='bg-white my-10 w-full  px-8 lg:px-10'>
       

         <div className='flex flex-row items-center gap-4 w-full justify-end my-10'>
         
            {
               [2,3, 4 ].map((num, ind) => (
                  <Button className='cursor-pointer ' onClick={() => setGridNum(num)} variant={'default'} key={ind}>{num}</Button>
               ))
            }
          
         
           <FilterDropdown />
         </div>
         <section className='w-full flex md:flex-row flex-col   gap-10'>
            <div className='md:w-1/5 hidden md:flex flex-col lg:p-4 '>
               <FilterSideBar2 />
            </div>
            <div className=' md:hidden lg:p-4'>
               <FilterDrawer />
            </div>
            <div className={clsx("md:w-4/5  h-fit  grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
               `${gridClasses[gridNum]}`)}>
               {
                  products.map(item => {
                     return <BasicCard key={item?.id} item={item} />
                     // return <SliderCard key={item?.id} item={item} />
                  })
               }

            </div>
         </section>

      </div>
   )
}

export default Shop2