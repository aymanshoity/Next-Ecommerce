import { Button } from '@/components/ui/button'
import {  MapPin, MapPinned } from 'lucide-react'
import React from 'react'

type Props = {}

function TechLocation({}: Props) {
  return (
    <div className='my-20 container-ecommerce bg-[#262626] rounded-md p-5 flex  md:flex-row  flex-col md:justify-between justify-center items-center gap-5'>
      <div className='text-white flex justify-center lg:items-center items-start gap-3'>
         <MapPin className='text-white size-10'/>
         <div >
            <p className='text-2xl font-semibold'>30+ Offline Stores</p>
            <p className=' font-semibold'>Visit our store and grab your desired tech product</p>
         </div>

      </div>
      <div>
         <span className='cursor-pointer rounded-sm hover:bg-[#eeeeee] flex gap-3 px-6 py-3 bg-white'>Find Our Store <MapPinned /></span>
      </div>
    </div>
  )
}

export default TechLocation