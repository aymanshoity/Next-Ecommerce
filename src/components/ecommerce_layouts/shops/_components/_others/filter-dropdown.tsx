"use client"
import React, { useEffect, useState } from 'react'
import { Filter, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CategoryBox from './category-box';
import { Slider } from 'antd';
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


function FilterDropdown() {
   const [isOpen, setIsOpen] = useState(false)
   const [categories, setCategories] = useState('')
   const [size, setSize] = useState('')
   const [color, setColor] = useState('')
   const [sortIndex, setSortIndex] = useState('')
   const [disabled, setDisabled] = useState(false);
   const [priceValue,setPriceValue]=useState(10)
   const onChange = (checked: boolean) => {
      setDisabled(checked);
   };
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
   return (
      <div className='relative  w-full my-5'>

         {/* <div className='flex justify-end  w-fit '>
            <Button onClick={() => setIsOpen(true)} className="cursor-pointer" variant={"outline"}><SlidersHorizontal />
            </Button>
         </div> */}
         <div onClick={() => setIsOpen(true)} className="flex justify-end cursor-pointer items-center">
            <SlidersHorizontal className='mr-3'/> Filter

         </div>
         <div
            id="dropdown-container" style={{boxShadow:`0 4px 2px -2px rgba(0, 0, 0, 0.1)`}}
            className={`border absolute left-0 top-full w-full bg-white  mt-2 p-5 z-30 transition-all duration-300 ${isOpen ? "opacity-100 max-h-96 scale-100" : "opacity-0 max-h-0 scale-95"
               } overflow-hidden`}
         >
            <h1 className='font-bold text-xl'>Filter By</h1>
            <div className='grid gris-cos1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-y-auto'>

               <div className='my-5'>

                  <h1 className='font-bold text-sm  my-3 '>CATEGORIES</h1>

                  {
                     lifestyleCategories.map((category, index) => {
                        return <p onClick={() => setCategories(category?.value)} className={`my-2 w-fit cursor-pointer hover:text-red-600 ${categories === category?.value && 'text-red-600 '}`} key={index}>{category?.label}</p>
                     })
                  }





               </div>

               <div className='my-5'>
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


                  </div>

                  <div className='flex flex-col items-start justify-center gap-5'>
                     <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
                     <Button className=' w-full' variant={'outline'}>Reset</Button>
                  </div>
               </div>
            </div >
         </div>
      </div>

   )
}

export default FilterDropdown