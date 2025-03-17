"use client"
import React, { useState } from 'react'
import CategoryBox from './category-box'
import { Slider, Switch } from 'antd';
import { Button } from '@/components/ui/button';
import { Slider } from "@/components/ui/slider"
import { Filter } from 'lucide-react';
type SliderProps = React.ComponentProps<typeof Slider>
import {
   Drawer,
   DrawerClose,
   DrawerContent,
   DrawerDescription,
   DrawerFooter,
   DrawerHeader,
   DrawerTitle,
   DrawerTrigger,
} from "@/components/ui/drawer"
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



function FilterDrawer() {
   const [categories, setCategories] = useState('')
   const [size, setSize] = useState('')
   const [color, setColor] = useState('')
   const [sortIndex, setSortIndex] = useState('')
   const [disabled, setDisabled] = useState(false);

   const onChange = (checked: boolean) => {
      setDisabled(checked);
   };
   return (
      <Drawer>
         <DrawerTrigger asChild>
            <div className='flex justify-end'>
               <Button className="cursor-pointer" variant={"outline"}><Filter />
               </Button>
            </div>

         </DrawerTrigger>
         <DrawerContent>
            <div className=' overflow-y-scroll'>
               <DrawerHeader>
                  <DrawerTitle className='font-semibold '>Filter By</DrawerTitle>
                  <DrawerDescription className=''>Set your daily activity goal.</DrawerDescription>
               </DrawerHeader>

               <div className='grid grid-cols-2 border p-8'>
                  <div className='my-5 '>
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




               </div>
               <div className='px-8'>
                  <div >
                     <h1 className='font-semibold text-sm  my-5 '>SIZES</h1>
                     <CategoryBox categorylist={sizes} />

                  </div>

                  <div >
                     <h1 className='font-semibold text-sm  my-5 '>PRICE RANGE</h1>
                     {/* <Slider className='text-black my-2' range defaultValue={[20, 50]} disabled={disabled} /> */}
                     <Slider
                        defaultValue={[50]}
                        min={20}
                        max={80}
                        step={1}
                        className='w-full'
                     />
                  </div>
                  <DrawerFooter className='w-full'>

                     <DrawerClose asChild>
                        <Button className='mt-5 w-full' variant={'default'}>Filter</Button>
                     </DrawerClose>
                     <Button className=' w-full' variant={'outline'}>Reset</Button>
                  </DrawerFooter>
               </div>





            </div>
         </DrawerContent>
      </Drawer>

   )
}

export default FilterDrawer