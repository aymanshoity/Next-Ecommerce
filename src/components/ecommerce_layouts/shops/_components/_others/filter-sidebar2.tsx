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
import { Checkbox } from '@/components/ui/checkbox';
// import { ChevronDown, ChevronUp } from 'lucide-react';



function FilterSideBar2({filters}: any) {
   const pathname = usePathname()
   const searchParams = useSearchParams()
   const searchedCategory = searchParams.get('category') ? String(searchParams.get('category')) : "";
   const brand = searchParams.get('brand') ? String(searchParams.get('brand')) : "";
   const raw = searchParams.get('attribute');
   let attributeArray: any[] = raw ? raw.split(',') : [];

   console.log(attributeArray)
   
   const [disabled, setDisabled] = useState(false);
   const onChange = (checked: boolean) => {
      setDisabled(checked);
   };

   function createQueryString(params: Record<string, string>) {
    const searchParams = new URLSearchParams();
    for (const key in params) {
      searchParams.set(key, params[key]);
    }
    return searchParams.toString();
  }

  console.log(filters)

   return (
      <div>
         <h1 className='font-semibold'>Filter By</h1>
         <div className=''>
            <Accordion key={'a'} type="single" defaultValue='item-1'>
               <AccordionItem  value="item-1">
                  <AccordionTrigger className='font-bold text-sm  cursor-pointer'>CATEGORIES</AccordionTrigger>
                  <AccordionContent>
                     <CategoryTree data={filters.categories} searchedCategory={searchedCategory}/>
                  </AccordionContent>
               </AccordionItem>
            </Accordion>
         </div>
         <hr />
         {filters.attributes.map((attribute: any, index: any) => {
            return <div key={index}>
            <div className='' key={index}>
               <Accordion key={index} type="single" collapsible>
                  <AccordionItem value="item-1">
                     <AccordionTrigger className='font-bold text-sm  my-3 cursor-pointer'>{attribute.title}</AccordionTrigger>
                     <AccordionContent>
                        {
                           filters.currentAttributes.map((filter: any, index: any) => {
                              if(filter.attributeId == attribute.id)
                                 return <Link className="flex items-center gap-2 flex-1" href={`${pathname}?${createQueryString({'page': '1','attribute': attributeArray.includes(filter.attributeVariationId.toString()) ? (attributeArray.filter(item => item !== filter.attributeVariationId.toString())).map(x => x.trim()).join(',') :  attributeArray.length > 0 ? attributeArray.map(x => x.trim()).join(',')+","+filter.attributeVariationId : filter.attributeVariationId })}`}
                                 passHref>
                                    {/* <div key={index} className="flex items-center gap-2 flex-1 my-2">
                                    <span>
                                       {filter.title}
                                    </span>
                                    </div> */}
                                    <Checkbox checked={attributeArray.includes(filter.attributeVariationId.toString())} className=" my-2" />{filter.title}
                                 </Link>
                           })
                        }
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>
            </div>
            <hr />
            </div>
         })}
         
         {/* <div className='my-5'>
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

         {/* 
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