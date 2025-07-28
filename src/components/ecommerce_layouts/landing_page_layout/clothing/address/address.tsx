import { Truck } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

type Props = {}

function Address({ }: Props) {
  return (
    <div className=' -mx-[5.5%] my-20'>
      <div className="bg-[url('https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-1-copy.jpg')] bg-cover bg-center bg-black/20 bg-blend-overlay h-[400px] w-full">

      </div >
      <div className='bg-black p-10 text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
        <div className='flex flex-col items-center justify-center'>
          <Truck className='size-8 ' />
          <p className='font-semibold'>Shipping Area</p>
          <p className=''>All over the Bangladesh</p>
        </div>
        <div className='flex flex-col items-center justify-center'>
          <Truck className='size-8 ' />
          <p className='font-semibold'>Delivery Time</p>
          <p className=''>Within 7 days in entire state</p>
        </div>
        <div className='flex flex-col items-center justify-center'>
          <Truck className='size-8 ' />
          <p className='font-semibold'>Shipping Area</p>
          <p className=''>All over the Bangladesh</p>
        </div>
        <div className='flex flex-col items-center justify-center'>
          <Truck className='size-8 ' />
          <p className='font-semibold'>Shipping Area</p>
          <p className=''>All over the Bangladesh</p>
        </div>
      </div>

    </div>
  )
}

export default Address