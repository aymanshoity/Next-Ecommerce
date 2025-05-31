"use client"
import React, { useState } from 'react'
import CategoryBox from './category-box'
import { Slider } from 'antd';
import { Button } from '@/components/ui/button';
import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from "@/components/ui/accordion"
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import Link from "next/link";
import CategoryTree from './tree-select-category';
// import { ChevronDown, ChevronUp } from 'lucide-react';
const sizes = [
   {
      value: "small",
      label: "Small",
   },
   {
      value: "medium",
      label: "Medium",
   },
   {
      value: "large",
      label: "Large",
   },
   {
      value: "extra-large",
      label: "Extra Large",
   },
];
const lifestyleCategories = [
   {
      value: "fashion",
      label: "Fashion",
   },
   {
      value: "beauty",
      label: "Beauty",
   },
   {
      value: "home-decor",
      label: "Home Decor",
   },
   {
      value: "fitness",
      label: "Fitness",
   },
   {
      value: "travel",
      label: "Travel",
   },
   {
      value: "gadgets",
      label: "Gadgets",
   },
   {
      value: "wellness",
      label: "Wellness",
   },
];
const tags = [
   {
      value: "popular",
      label: "Popular",
   },
   {
      value: "best-sale",
      label: "Best Sale",
   },
   {
      value: "new-arrival",
      label: "New Arrival",
   },
   {
      value: "trending",
      label: "Trending",
   },
   {
      value: "limited-edition",
      label: "Limited Edition",
   },
];
const colors = [
   {
      value: "red",
      label: "Red",
   },
   {
      value: "blue",
      label: "Blue",
   },
   {
      value: "green",
      label: "Green",
   },
   {
      value: "black",
      label: "Black",
   },
   {
      value: "white",
      label: "White",
   },
];



function FilterSideBar2({categories}) {
   console.log(categories)
   const pathname = usePathname()
   const searchParams = useSearchParams()
   const searchedCategory = searchParams.get('category') ? String(searchParams.get('category')) : "";
   const brand = searchParams.get('brand') ? String(searchParams.get('brand')) : "";
   
   
   // const [categories, setCategories] = useState('')
   const [size, setSize] = useState('')
   const [color, setColor] = useState('')
   const [sortIndex, setSortIndex] = useState('')
   const [disabled, setDisabled] = useState(false);
   const onChange = (checked: boolean) => {
      setDisabled(checked);
   };
   return (
      <div>
         <h1 className='font-semibold'>Filter By</h1>
         <div className='my-5'>
            <Accordion type="single" defaultValue='item-1'>
               <AccordionItem value="item-1">
                  <AccordionTrigger className='font-bold text-sm  cursor-pointer'>CATEGORIES</AccordionTrigger>
                  <AccordionContent>
                     {/* {
                        categories.categories.map((category, index) => {
                           return <Link href={`${pathname}?${createQueryString('category', (category.slug).toString())}`} passHref>
                           <p // onClick={() => setCategories(category?.value)} 
                           className={`my-2 w-fit cursor-pointer hover:text-red-600 ${searchedCategory === category?.slug && 'text-red-600 '}`}
                           key={index}>
                              {category?.title}
                           </p>
                           </Link>
                        })
                     }
                   */}

                     <CategoryTree data={categories} searchedCategory={searchedCategory}/>
                  </AccordionContent>
               </AccordionItem>
            </Accordion>




         </div>
         <hr />
         {/* <div className='my-5'>
            <Accordion type="single" collapsible>
               <AccordionItem value="item-1">
                  <AccordionTrigger className='font-bold text-sm  my-3 cursor-pointer'>COLORS</AccordionTrigger>
                  <AccordionContent>
                     {
                        colors.map((category, index) => {
                           return <p onClick={() => setColor(category?.value)} className={`my-2 w-fit cursor-pointer hover:text-red-600 ${color === category?.value && 'text-red-600 '}`} key={index}>{category?.label}</p>
                        })
                     }
                  </AccordionContent>
               </AccordionItem>
            </Accordion>



         </div> */}
         {/* <hr />
         <div className='my-5'>
            <Accordion type="single" collapsible>
               <AccordionItem value="item-1">
                  <AccordionTrigger className='font-bold text-sm  my-3 cursor-pointer'>SORT BY</AccordionTrigger>
                  <AccordionContent>
                     {
                        tags.map((category, index) => {
                           return <p onClick={() => setSortIndex(category?.value)} className={`my-2 cursor-pointer w-fit hover:text-red-600 ${sortIndex === category?.value && 'text-red-600 '}`} key={index}>{category?.label}</p>
                        })
                     }
                  </AccordionContent>
               </AccordionItem>
            </Accordion>
         </div>
         <hr /> */}

         {/* <div>
            <h1 className='font-semibold text-sm  my-5 '>SIZES</h1>
            <CategoryBox categorylist={sizes} />

         </div>
         <hr />
         <div>
            <h1 className='font-semibold text-sm  my-5 '>PRICE RANGE</h1>
            <Slider
               trackStyle={[{ background: "#000000", height: '1px' }]}
               range={{ draggableTrack: true }} defaultValue={[20, 50]} />


         </div>
         <hr />
         <div className='flex flex-col items-start justify-center gap-5'>
            <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
            <Button className=' w-full' variant={'outline'}>Reset</Button>
         </div> */}
      </div >
   )
}

export default FilterSideBar2