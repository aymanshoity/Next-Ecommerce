'use client'

import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import CategoryBox from './category-box';
import { Button } from '@/components/ui/button';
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
export default function BasicSelect() {
   const [isOpen, setIsOpen] = useState(false);
   const [categories, setCategories] = useState('')
   const [size, setSize] = useState('')
   const [color, setColor] = useState('')
   const [sortIndex, setSortIndex] = useState('')
   const [disabled, setDisabled] = useState(false);
   // array of options 
   const options = ['Apple', 'banana', 'chips'];

   return (
      <div className='relative w-full'>
         {/* dropdown - btn */}
         <div onClick={() => setIsOpen(!isOpen)} className="border w-fit cursor-pointer items-center">
            <SlidersHorizontal />

         </div>
         {/* dropdown - options  */}
         <div className={`${isOpen ? 'visible top-0 opacity-100' : 'invisible -top-4 opacity-0'} absolute z-50 bg-white mx-auto  w-full  p-4 my-5 border duration-300`}>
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
                     {/* <Slider 
                     trackStyle={[{ background: "#000000" ,height:'1px'}]} 
                     range={{ draggableTrack: true }} defaultValue={[20, 50]}/> */}


                  </div>

                  <div className='flex flex-col items-start justify-center gap-5'>
                     <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
                     <Button className=' w-full' variant={'outline'}>Reset</Button>
                  </div>
               </div>
            </div >
         </div>
      </div>
   );
}

