'use client'
import React, { useState } from 'react'

// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
import {
   Sheet,
   SheetClose,
   SheetContent,
   SheetDescription,
   SheetFooter,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from "@/components/ui/sheet"
import { SlidersHorizontal } from 'lucide-react'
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
import { Button } from "@/components/ui/button"
import CategoryBox from './category-box';
function FilterRightDrawer() {
   const [categories, setCategories] = useState('')
   const [size, setSize] = useState('')
   const [color, setColor] = useState('')
   const [sortIndex, setSortIndex] = useState('')
   return (
      <Sheet>
         <SheetTrigger asChild>
            <span className='cursor-pointer flex gap-3'><SlidersHorizontal /> Filter</span>
         </SheetTrigger>
         <SheetContent className='overflow-y-auto'>
            <SheetHeader>
               <SheetTitle className='font-bold text-xl'>Filter By</SheetTitle>
               <SheetDescription asChild>
                  <div>
                  <div className='grid grid-cols-2' >

                     <div className='my-5' >

                        <h1 className='font-bold text-sm  my-3 '>CATEGORIES</h1>

                        {
                           lifestyleCategories.map((category, index) => {
                              return <p onClick={() => setCategories(category?.value)} 
                              className={`my-2 w-fit cursor-pointer hover:text-red-600 ${categories === category?.value
                                  && 'text-red-600 '}`}
                                   key={index}>
                                    {category?.label}
                                 </p>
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


                  </div >
                  <div>
                     <div>
                        <h1 className='font-semibold text-sm  my-5 '>SIZES</h1>
                        <CategoryBox categorylist={sizes} />

                     </div>

                     <div>
                        <h1 className='font-semibold text-sm  my-5 '>PRICE RANGE</h1>
                        


                     </div>

                     <div className='flex flex-col items-start justify-center gap-5'>
                        <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
                        <Button className=' w-full' variant={'outline'}>Reset</Button>
                     </div>
                  </div>
                  </div>
               </SheetDescription>
            </SheetHeader>

            <SheetFooter>
               <SheetClose asChild>

               </SheetClose>
            </SheetFooter>
         </SheetContent>
      </Sheet>
   )
}

export default FilterRightDrawer