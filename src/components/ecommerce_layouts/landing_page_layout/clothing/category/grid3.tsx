import BasicCard from '@/components/ecommerce_layouts/shops/_components/basic-card'
import { Separator } from '@/components/ui/separator'
import { Col, Row } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Props = {}

function Grid3({ }: Props) {
   const category = [
      { category_id: 1, category_image: 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg', category_name: 'Bag' },
      { category_id: 2, category_image: 'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg', category_name: 'Model' },
      { category_id: 3, category_image: 'https://shordindu.com.bd/wp-content/uploads/2024/02/DSC04948-S-copy-1-600x600.jpg', category_name: 'Baggy' },
      { category_id: 4, category_image: 'https://shordindu.com.bd/wp-content/uploads/2025/05/DSC04873-Edit-600x600.jpg', category_name: 'Electronics' },
      { category_id: 5, category_image: 'https://shordindu.com.bd/wp-content/uploads/2024/03/DSC05251-copy-600x600.jpg', category_name: 'clothe' },
      { category_id: 6, category_image: 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07830-copy-600x600.jpg', category_name: 'clothe' },

   ]

   return (
      <div className='container my-20'>
         <h1 className='my-5 text-2xl md:text-left text-center font-semibold'>Top Categories</h1>
         <Separator className="my-4 bg-black" />
        
          <section className='flex md:flex-row flex-col gap-5'>
            <div className='md:w-[25%] '>
              <Image style={{width:'100%'}}
                                   width={400}
                                   height={400}
                                   src={category[1].category_image}
                                   alt={category[1].category_name}
                                   className='aspect-square mb-5'
                                /> 
              <Image style={{width:'100%'}}
                                   width={400}
                                   height={400}
                                   src={category[2].category_image}
                                   alt={category[2].category_name}
                                   className='aspect-square'
                                /> 
            </div>
            <div className='md:w-[50%]'>
               <Image style={{width:'100%'}}
                                   width={500}
                                   height={300}
                                   src={category[5].category_image}
                                   alt={category[5].category_name}
                                   className='h-full'
                                /> 
             
            </div>
            <div className='md:w-[25%]'>

               <Image style={{width:'100%'}}
                                   width={400}
                                   height={400}
                                   src={category[3].category_image}
                                   alt={category[3].category_name}
                                   className='aspect-square mb-5'
                                /> 
              <Image style={{width:'100%'}}
                                   width={400}
                                   height={400}
                                   src={category[4].category_image}
                                   alt={category[4].category_name}
                                   className='aspect-square'
                                /> 
            </div>
          </section>
        
      </div>
   )
}

export default Grid3;