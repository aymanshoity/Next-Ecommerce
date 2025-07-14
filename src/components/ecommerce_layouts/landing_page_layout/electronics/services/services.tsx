import { Laptop } from 'lucide-react'
import React from 'react'



function TechServices() {
   return (
      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 my-20 gap-5 container-ecommerce'>
         <div className='bg-[#eeeeee] p-5 flex gap-4 rounded-md'>
            <div className='bg-black w-12 h-12 rounded-full flex items-center justify-center '>
               <Laptop className='text-white'/>
            </div>
            <div>
               <p className='text-lg font-semibold'>Laptop Finder</p>
               <p className=' '>Find Your Laptop Easily</p>
            </div>
         </div>
         <div className='bg-[#eeeeee] p-5 flex gap-4 rounded-md'>
            <div className='bg-black w-12 h-12 rounded-full flex items-center justify-center '>
               <Laptop className='text-white'/>
            </div>
            <div>
               <p className='text-lg font-semibold'>Laptop Finder</p>
               <p className=' '>Find Your Laptop Easily</p>
            </div>
         </div>
         <div className='bg-[#eeeeee] p-5 flex gap-4 rounded-md'>
            <div className='bg-black w-12 h-12 rounded-full flex items-center justify-center '>
               <Laptop className='text-white'/>
            </div>
            <div>
               <p className='text-lg font-semibold'>Laptop Finder</p>
               <p className=' '>Find Your Laptop Easily</p>
            </div>
         </div>
         <div className='bg-[#eeeeee] p-5 flex gap-4 rounded-md'>
            <div className='bg-black w-12 h-12 rounded-full flex items-center justify-center '>
               <Laptop className='text-white'/>
            </div>
            <div>
               <p className='text-lg font-semibold'>Laptop Finder</p>
               <p className=' '>Find Your Laptop Easily</p>
            </div>
         </div>
      </div>
   )
}

export default TechServices