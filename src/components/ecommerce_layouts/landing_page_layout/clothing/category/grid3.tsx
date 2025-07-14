import BasicCard from '@/components/ecommerce_layouts/shops/_components/basic-card'
import { Separator } from '@/components/ui/separator'
import { Col, Row } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Props = {}









// https://i.ibb.co/HDYw3VXr/pexels-dhanno-20777171.jpg
// https://i.ibb.co/5dCJBXN/pexels-dhanno-25185004.jpg
// https://i.ibb.co/MDpT17Hb/pexels-dhanno-18977058.jpg
// https://i.ibb.co/9JPTXMm/pexels-dhanno-26973348.jpg
// https://i.ibb.co/9kn4pqLL/pexels-dhanno-25184992.jpg

// https://i.ibb.co/SwqHnmns/pexels-dhanno-20690508.jpg
function Grid3({ }: Props) {
   const category = [
      { category_id: 1, category_image: 'https://i.ibb.co/HDYw3VXr/pexels-dhanno-20777171.jpg', category_name: 'Bag' },
      { category_id: 2, category_image: 'https://i.ibb.co/5dCJBXN/pexels-dhanno-25185004.jpg', category_name: 'Model' },
      { category_id: 3, category_image: 'https://i.ibb.co/MDpT17Hb/pexels-dhanno-18977058.jpg', category_name: 'Baggy' },
      { category_id: 4, category_image: 'https://i.ibb.co/9JPTXMm/pexels-dhanno-26973348.jpg', category_name: 'Electronics' },
      { category_id: 5, category_image: 'https://i.ibb.co/9kn4pqLL/pexels-dhanno-25184992.jpg', category_name: 'clothe' },
      { category_id: 6, category_image: 'https://i.ibb.co/ZpXLrSDN/pexels-dhanno-20690539.jpg', category_name: 'clothe' },
      
   ]

   return (
      <div className='container-ecommerce my-20'>
         <h1 className='my-5 text-2xl  text-center font-semibold'>TOP CATEGORIES</h1>
         {/* <Separator className="my-4 bg-black" /> */}
        
          <section className='flex md:flex-row flex-col gap-5  '>
            <div className='md:w-[30%] '>
              <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[1].category_image}
                                   alt={category[1].category_name}
                                   className='aspect-[4/3] mb-5'
                                /> 
              <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[2].category_image}
                                   alt={category[2].category_name}
                                   className='aspect-[4/3]'
                                /> 
            </div>
            <div className='md:w-[40%] '>
               <Image style={{width:'100%'}}
                                   width={500}
                                   height={300}
                                   src={category[5].category_image}
                                   alt={category[5].category_name}
                                   className='h-full aspect-[4/3] '
                                /> 
             
            </div>
            <div className='md:w-[30%]'>

               <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[3].category_image}
                                   alt={category[3].category_name}
                                   className='aspect-[4/3] mb-5'
                                /> 
              <Image style={{width:'100%'}}
                                   width={500}
                                   height={500}
                                   src={category[4].category_image}
                                   alt={category[4].category_name}
                                   className='aspect-[4/3]'
                                /> 
            </div>
          </section>
        
      </div>
   )
}

export default Grid3;