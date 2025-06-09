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
import { usePathname, useSearchParams, redirect } from "next/navigation";
import { useCallback } from "react";
import Link from "next/link";
import CategoryTree from './tree-select-category';
import { Checkbox } from '@/components/ui/checkbox';
// import { ChevronDown, ChevronUp } from 'lucide-react';



function FilterSideBar2({filters, showCategory, category}: any) {
   const pathname = usePathname()
   const searchParams = useSearchParams()
   const brand = searchParams.get('brand') ? String(searchParams.get('brand')) : "";
   const min = searchParams.get('min') ? Number(searchParams.get('min')) : undefined;
   const max = searchParams.get('max') ? Number(searchParams.get('max')) : undefined;
   const raw = searchParams.get('attribute');
   let attributeArray: any[] = raw ? raw.split(',') : [];
   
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


//   console.log(filters)

   const onChangeRange = (value: number[]) => {
      // console.log('onChangeComplete: ', value[0]);
      let min = value[0]
      let max = value[1]
      if(attributeArray.length > 0){
         redirect(`${pathname}?${createQueryString({'page': '1','attribute': attributeArray.map(x => x.trim()).join(',') ,'min': min.toString(), 'max': max.toString()})}`)
      }else{
         redirect(`${pathname}?${createQueryString({'page': '1','min': min.toString(), 'max': max.toString()})}`)
      }
   };


   function min_max_params (): string {
      if(min != undefined && max != undefined){
         return  `&min=${min.toString()}&max=${max.toString()}`;
      }else {
         return "";
      }
   }


   return (
      <div>
         <h1 className='font-semibold mb-4'>FILTER BY</h1>
         {showCategory && 
            <><div className='' key={'a'}>
               <Accordion key={'a'} type="single" defaultValue='item-1'>
                  <AccordionItem  value="item-1">
                     <AccordionTrigger className='font-bold text-sm  cursor-pointer'>CATEGORIES</AccordionTrigger>
                     <AccordionContent key={'a'}>
                        <CategoryTree data={filters.categories} searchedCategory={category}/>
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>
            </div>
            <hr /></>
         }
         {filters.attributes.map((attribute: any, index: any) => {
            if (filters.currentAttributes.filter((item: any) => item.attributeId === attribute.id).length > 0)
               return <div key={index + 1}>
               <div key={index + 1}>
                  <Accordion key={index + 1} type="single" collapsible>
                  <AccordionItem value={index + 1}>
                     <AccordionTrigger className='font-bold text-sm  my-3 cursor-pointer'>{attribute.title}</AccordionTrigger>
                     <AccordionContent key={index + 1} asChild>
                        {
                           filters.currentAttributes.map((filter: any, index: any) => {
                              if(filter.attributeId == attribute.id)
                                 return <Link className="flex items-center gap-2 flex-1" href={`${pathname}?${createQueryString({'page': '1','attribute': attributeArray.includes(filter.attributeVariationId.toString()) ? (attributeArray.filter(item => item !== filter.attributeVariationId.toString())).map(x => x.trim()).join(',') :  attributeArray.length > 0 ? attributeArray.map(x => x.trim()).join(',')+","+filter.attributeVariationId : filter.attributeVariationId})}${min_max_params()}`}
                                 passHref key={filter.attributeVariationId}>
                                    {/* <div key={index} className="flex items-center gap-2 flex-1 my-2">
                                    <span>
                                       {filter.title}
                                    </span>
                                    </div> */}
                                    <Checkbox checked={attributeArray.includes(filter.attributeVariationId.toString())} className=" my-2" key={filter.attributeVariationId} />{filter.title}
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

         {filters.priceRange.min != filters.priceRange.max ?
         <div key={"priceRange"}>
            <h1 className='font-bold text-sm  my-5 '>PRICE RANGE</h1>
            <Slider
               trackStyle={[{ background: "#000000",  }]}
               range={{ draggableTrack: true }} defaultValue={[min ? Number(min): filters.priceRange.min, max ? Number(max) : filters.priceRange.max]} min={filters.priceRange.min} max={filters.priceRange.max} onChangeComplete={onChangeRange} />
         </div> : null }
         {/* <hr />
         <div className='flex flex-col items-start justify-center gap-5'>
            <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
            <Button className=' w-full' variant={'outline'}>Reset</Button>
         </div> */}
      </div >
   )
}

export default FilterSideBar2