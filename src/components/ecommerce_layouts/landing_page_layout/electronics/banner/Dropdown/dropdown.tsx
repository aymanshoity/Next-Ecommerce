"use client"
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ChevronDown, ChevronRight, ChevronUp, Menu } from 'lucide-react'
import { lightningCssTransform } from 'next/dist/build/swc/generated-native'
import React, { useState } from 'react'

type Props = {}
const electronicCategories = [
   {
      label: "Mobile Phones",
      value: "mobile_phones",
      quantity: 120,
      children: [
         { label: "Apple", value: "apple", quantity: 25 },
         { label: "Samsung", value: "samsung", quantity: 30 },
         { label: "Xiaomi", value: "xiaomi", quantity: 15 },
         { label: "OnePlus", value: "oneplus", quantity: 10 },
         { label: "Google", value: "google", quantity: 8 },
         { label: "Realme", value: "realme", quantity: 12 },
      ],
   },
   {
      label: "Laptops",
      value: "laptops",
      quantity: 90,
      children: [
         { label: "Apple", value: "apple", quantity: 18 },
         { label: "Dell", value: "dell", quantity: 15 },
         { label: "HP", value: "hp", quantity: 12 },
         { label: "Lenovo", value: "lenovo", quantity: 14 },
         { label: "Asus", value: "asus", quantity: 10 },
         { label: "MSI", value: "msi", quantity: 8 },
         { label: "Acer", value: "acer", quantity: 13 },
      ],
   },
   {
      label: "Televisions",
      value: "televisions",
      quantity: 60,
      children: [
         { label: "Samsung", value: "samsung", quantity: 14 },
         { label: "LG", value: "lg", quantity: 10 },
         { label: "Sony", value: "sony", quantity: 12 },
         { label: "TCL", value: "tcl", quantity: 8 },
         { label: "Panasonic", value: "panasonic", quantity: 9 },
         { label: "Hisense", value: "hisense", quantity: 7 },
      ],
   },
   {
      label: "Tablets",
      value: "tablets",
      quantity: 40,
      children: [
         { label: "Apple", value: "apple", quantity: 12 },
         { label: "Samsung", value: "samsung", quantity: 10 },
         { label: "Lenovo", value: "lenovo", quantity: 7 },
         { label: "Microsoft", value: "microsoft", quantity: 6 },
         { label: "Amazon", value: "amazon", quantity: 5 },
      ],
   },
   {
      label: "Smart Watches",
      value: "smart_watches",
      quantity: 35,
      children: [
         { label: "Apple", value: "apple", quantity: 8 },
         { label: "Samsung", value: "samsung", quantity: 7 },
         { label: "Garmin", value: "garmin", quantity: 6 },
         { label: "Fitbit", value: "fitbit", quantity: 5 },
         { label: "Fossil", value: "fossil", quantity: 4 },
         { label: "Huawei", value: "huawei", quantity: 5 },
      ],
   },
   {
      label: "Headphones & Earbuds",
      value: "audio_devices",
      quantity: 50,
      children: [
         { label: "Sony", value: "sony", quantity: 8 },
         { label: "Bose", value: "bose", quantity: 7 },
         { label: "Apple", value: "apple", quantity: 9 },
         { label: "Samsung", value: "samsung", quantity: 6 },
         { label: "JBL", value: "jbl", quantity: 5 },
         { label: "Sennheiser", value: "sennheiser", quantity: 6 },
         { label: "Beats", value: "beats", quantity: 4 },
         { label: "Beas", value: "beas", quantity: 3 },
         { label: "Bats", value: "bats", quantity: 2 },
      ],
   },
   {
      label: "Cameras",
      value: "cameras",
      quantity: 32,
      children: [
         { label: "Canon", value: "canon", quantity: 7 },
         { label: "Nikon", value: "nikon", quantity: 6 },
         { label: "Sony", value: "sony", quantity: 5 },
         { label: "Fujifilm", value: "fujifilm", quantity: 4 },
         { label: "Panasonic", value: "panasonic", quantity: 5 },
         { label: "GoPro", value: "gopro", quantity: 5 },
      ],
   },
   {
      label: "Gaming Consoles",
      value: "gaming_consoles",
      quantity: 18,
      children: [
         { label: "Sony (PlayStation)", value: "sony", quantity: 7 },
         { label: "Microsoft (Xbox)", value: "microsoft", quantity: 6 },
         { label: "Nintendo", value: "nintendo", quantity: 5 },
      ],
   },
];

function Dropdown({ }: Props) {
   const [isOpen, setIsOpen] = useState(false);
   const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
   const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
   return (
      <section className='my-20 container-ecommerce  h-[10px] relative'>
         <div className="absolute top-0 left-0  z-50">
            <button
               onClick={() => setIsOpen(!isOpen)}
               className="border flex h-full md:w-[220px] w-full items-center justify-between font-medium text-white outline-none bg-black px-4 py-2 rounded"
            >
               <span className='flex gap-2'><Menu />CATEGORIES</span>
               <span>
                  {isOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
               </span>
            </button>
            {/* dekstop */}
            <div
               className={`hidden  lg:grid  bg-white z-50   text-zinc-400 transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]  pt-3 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
               <div className=" overflow-visible text-sm rounded-md">
                  <ul className='w-[220px] border relative overflow-visible'>
                     {electronicCategories.map((category) => {
                        return (
                           <li key={category.value} className='group border-b-[1px] flex justify-between p-[10px] cursor-pointer hover:bg-[#eeeeee]' >
                              <span>{category.label} ({category.quantity})</span> <ChevronRight />
                              {/* submenu */}
                              <div style={{backgroundImage:'url(https://electro.madrasthemes.com/wp-content/uploads/2016/03/megamenu-7.png)' ,backgroundRepeat: "no-repeat", backgroundSize: "cover", }} className='absolute top-0 left-full bottom-0 bg-white xl:w-3xl md:w-lg    overflow-y-auto z-10 grid grid-cols-4 p-5 border border-zinc-200 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300'>
                                 {category.children?.map(child =>
                                 (
                                    <div key={child.value}>
                                       <p className='font-semibold underline text-lg  text-zinc-700 hover:black cursor-pointer'>
                                       {child.label}
                                       </p>
                                       <p>Hello Buddy</p>
                                       <p>Hello Buddy</p>
                                       <p>Hello Buddy</p>
                                       <p>Hello Buddy</p>
                                      
                                    </div>
                                    
                                 )
                                 )}
                              </div>
                           </li>
                        )
                     })}
                  </ul>

               </div>
            </div>
            {/* Mobile */}
            <div
               className={`grid lg:hidden bg-white z-50 text-zinc-400 transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] pb-1 pt-3 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
            >
               <div className="overflow-visible text-sm">
                  <ul className="w-full border relative overflow-visible">
                     {electronicCategories.map((category) => (
                        <li
                           key={category.value}
                           onClick={() =>
                              setOpenMobileSubmenu(
                                 openMobileSubmenu === category.value ? null : category.value
                              )
                           }
                           className="group flex flex-col  justify-between  cursor-pointer hover:bg-[#eeeeee] relative"
                        >
                           <div className="flex justify-between items-center p-2.5 border-b-[1px]">
                              <span >
                                 {category.label} ({category.quantity})
                              </span>
                              {openMobileSubmenu === category.value ? (
                                 <ChevronUp className="size-4" />
                              ) : (
                                 <ChevronDown className="size-4" />
                              )}
                           </div>
                           {/* submenu */}
                           {openMobileSubmenu === category.value && (
                              <div className="w-full bg-white  border-zinc-200">
                                 {category.children?.map((child) => (
                                    <div
                                       key={child.value}
                                       className="pl-8  border-b-[1px] p-2.5 bg-zinc-50  cursor-pointer"
                                    >
                                       {child.label} {child.quantity ? `(${child.quantity})` : ""}
                                    </div>
                                 ))}
                              </div>
                           )}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </section>
   )
}

export default Dropdown