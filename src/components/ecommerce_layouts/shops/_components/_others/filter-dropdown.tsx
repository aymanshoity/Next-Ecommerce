"use client"
import React, { useEffect, useState } from 'react'
import { Filter, SlidersHorizontal } from 'lucide-react'
import CategoryBox from './category-box';
import { Slider } from 'antd';
import { usePathname, useSearchParams, redirect } from "next/navigation";
import Link from "next/link";
import CategoryTree from './tree-select-category';
import { Checkbox } from '@/components/ui/checkbox';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@radix-ui/react-accordion';


function FilterDropdown({filters, showCategory, category}: any) {
   const [isOpen, setIsOpen] = useState(false)
   const pathname = usePathname()
   const searchParams = useSearchParams()
   const brand = searchParams.get('brand') ? String(searchParams.get('brand')) : "";
   const min = searchParams.get('min') ? Number(searchParams.get('min')) : undefined;
   const max = searchParams.get('max') ? Number(searchParams.get('max')) : undefined;
   const raw = searchParams.get('attribute');
   let attributeArray: any[] = raw ? raw.split(',') : [];

   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (!(event.target as HTMLElement).closest('#dropdown-container')) {
            setIsOpen(false)
         }
      }
      if (isOpen) {
         document.addEventListener('click', handleClickOutside)
      } else {
         document.removeEventListener('click', handleClickOutside)
      }
      return () => document.removeEventListener("click", handleClickOutside);
   }, [isOpen])

   
   function createQueryString(params: Record<string, string>) {
         const searchParams = new URLSearchParams();
         for (const key in params) {
         searchParams.set(key, params[key]);
         }
         return searchParams.toString();
      }
   
   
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
      <div className='relative w-full component-gap lg:flex hidden justify-end'>

         <div onClick={() => setIsOpen(!isOpen)} className="flex justify-end cursor-pointer items-center uppercase font-semibold">
            <SlidersHorizontal  size={16} className='mr-3'/>Filter
         </div>
         <div
            id="dropdown-container" style={{boxShadow:`0 4px 2px -2px rgba(0, 0, 0, 0.1)`}}
            className={`border absolute left-0 top-full w-full bg-white  mt-2 p-8 z-30 transition-all duration-300 ${isOpen ? "opacity-100  scale-100" : "opacity-0 max-h-0 scale-95"
               } overflow-hidden`}
         >
            {/* <h1 className='font-bold text-xl'>Filter By</h1> */}
            <div className='grid gris-cos1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-y-auto'>

               <div className='my-5 m-8'>
                  {showCategory && 
                        <><div className='' key={'a'}>
                           <Accordion key={'a'} type="single" defaultValue='item-1'>
                              <AccordionItem  value="item-1">
                                 <AccordionTrigger className='font-bold text-sm  cursor-pointer mb-4'>CATEGORIES</AccordionTrigger>
                                 <AccordionContent key={'a'}>
                                    <CategoryTree data={filters.categories} searchedCategory={category}/>
                                 </AccordionContent>
                              </AccordionItem>
                           </Accordion>
                        </div>
                        </>
                     }
               </div>

               {filters.attributes.map((attribute: any, index: any) => {
                        if (filters.currentAttributes.filter((item: any) => item.attributeId === attribute.id).length > 0)
                           return <div key={index + 1} className='my-5 m-8'>
                           <div>
                              <Accordion key={index + 1} type="multiple" defaultValue={["1", "2", "3", "4"]} >
                              <AccordionItem value={String(index + 1)}>
                                 <AccordionTrigger className='font-bold text-sm  my-3 cursor-pointer'>{attribute.title}</AccordionTrigger>
                                 <AccordionContent key={index + 1}>
                                    {
                                       filters.currentAttributes.map((filter: any, index: any) => {
                                          if(filter.attributeId == attribute.id)
                                             return <Link className="flex items-center gap-2 flex-1" href={`${pathname}?${createQueryString({'page': '1','attribute': attributeArray.includes(filter.attributeVariationId.toString()) ? (attributeArray.filter(item => item !== filter.attributeVariationId.toString())).map(x => x.trim()).join(',') :  attributeArray.length > 0 ? attributeArray.map(x => x.trim()).join(',')+","+filter.attributeVariationId : filter.attributeVariationId})}${min_max_params()}`}
                                             passHref key={filter.attributeVariationId}>
                                                <Checkbox checked={attributeArray.includes(filter.attributeVariationId.toString())} className=" my-2" key={filter.attributeVariationId} />{filter.title}
                                             </Link>
                                       })
                                    }
                                 </AccordionContent>
                              </AccordionItem>
                           </Accordion>
                        </div>
                        {/* <hr /> */}
                        </div>
                     })}

               <div className='my-5 m-8'>
                  {filters.priceRange.min != filters.priceRange.max ?
                  <div key={"priceRange"}>
                     <h1 className='font-bold text-sm  my-5 '>PRICE RANGE</h1>
                     <Slider
                        trackStyle={[{ background: "#000000",  }]}
                        range={{ draggableTrack: true }} defaultValue={[min ? Number(min): filters.priceRange.min, max ? Number(max) : filters.priceRange.max]} min={filters.priceRange.min} max={filters.priceRange.max} onChangeComplete={onChangeRange} />
                  </div> : null }
               </div>
               {/* <div className='my-5'>
                  <h1 className='font-bold text-sm  my-3 '>COLORS</h1>
                  {
                     colors.map((category, index) => {
                        return <p onClick={() => setColor(category?.value)} className={`my-2 w-fit cursor-pointer hover:text-red-600 ${color === category?.value && 'text-red-600 '}`} key={index}>{category?.label}</p>
                     })
                  }

               </div>

               <div className='my-5'>
                  <h1 className='font-bold text-sm  my-3'>SORT BY</h1>
                  {
                     tags.map((category, index) => {
                        return <p onClick={() => setSortIndex(category?.value)} className={`my-2 cursor-pointer w-fit hover:text-red-600 ${sortIndex === category?.value && 'text-red-600 '}`} key={index}>{category?.label}</p>
                     })
                  }

               </div>

               <div>
                  <div>
                     <h1 className='font-semibold text-sm  my-5 '>SIZES</h1>
                     <CategoryBox categorylist={sizes} />

                  </div>

                  <div>
                     <h1 className='font-semibold text-sm  my-5 '>PRICE RANGE</h1>
                     <Slider 
                     trackStyle={[{ background: "#000000" ,height:'1px'}]} 
                     range={{ draggableTrack: true }} defaultValue={[20, 50]}/>


                  </div> */}

                  {/* <div className='flex flex-col items-start justify-center gap-5'>
                     <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
                     <Button className=' w-full' variant={'outline'}>Reset</Button>
                  </div> */}
            </div>
         </div >
      </div>
      

   )
}

export default FilterDropdown