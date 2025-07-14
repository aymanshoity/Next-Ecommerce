import BasicCard from '@/components/ecommerce_layouts/shops/_components/basic-card'
import { Separator } from '@/components/ui/separator'
import { Col, Row } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Props = {}







// https://i.ibb.co/SwqHnmns/pexels-dhanno-20690508.jpg
function Grid3({ }: Props) {
   const category = [
      { category_id: 1, category_image: 'https://i.ibb.co/kVFQh2zY/pexels-dhanno-20690519.jpg', category_name: 'Bag' },
      { category_id: 2, category_image: 'https://i.ibb.co/N6xwHmX1/pexels-insta1-20841148.jpg', category_name: 'Model' },
      { category_id: 3, category_image: 'https://i.ibb.co/YBPTJv6R/pexels-dhanno-20593515.jpg', category_name: 'Baggy' },
      { category_id: 4, category_image: 'https://i.ibb.co/s9D2zVLv/pexels-dhanno-25184999.jpg', category_name: 'Electronics' },
      { category_id: 5, category_image: 'https://i.ibb.co/SwqHnmns/pexels-dhanno-20690508.jpg', category_name: 'clothe' },
      { category_id: 6, category_image: 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg', category_name: 'clothe' },

   ]

   return (
      <div className='container-ecommerce my-20'>
         <h1 className='my-5 text-2xl md:text-left text-center font-semibold'>Top Categories</h1>
         {/* <Separator className="my-4 bg-black" /> */}
        
          <section className='flex md:flex-row flex-col gap-5  '>
            <div className='md:w-[25%] '>
              <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[1].category_image}
                                   alt={category[1].category_name}
                                   className='aspect-[2/3] mb-5'
                                /> 
              <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[2].category_image}
                                   alt={category[2].category_name}
                                   className='aspect-[2/3]'
                                /> 
            </div>
            <div className='md:w-[50%] '>
               <Image style={{width:'100%'}}
                                   width={500}
                                   height={300}
                                   src={category[5].category_image}
                                   alt={category[5].category_name}
                                   className='h-full aspect-[2/3] '
                                /> 
             
            </div>
            <div className='md:w-[25%]'>

               <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[3].category_image}
                                   alt={category[3].category_name}
                                   className='aspect-[2/3] mb-5'
                                /> 
              <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[4].category_image}
                                   alt={category[4].category_name}
                                   className='aspect-[2/3]'
                                /> 
            </div>
          </section>
        
      </div>
   )
}

export default Grid3;