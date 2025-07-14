import BasicCard from '@/components/ecommerce_layouts/shops/_components/basic-card'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import VerticalGallery2 from './mobile_category'
import HorizontalGallery from './mobile_category2'

type Props = {}





function ProductCollections({ }: Props) {
   const category = [
      { category_id: 1, category_image: 'https://i.ibb.co/07GVJf8/pexels-dhanno-20690516.jpg', category_name: 'Bag' },
      { category_id: 2, category_image: 'https://i.ibb.co/qFV6HGm8/pexels-dhanno-19281311.jpg', category_name: 'Model' },
      { category_id: 3, category_image: 'https://i.ibb.co/N6r82RRq/pexels-dhanno-20407233.jpg', category_name: 'Baggy' },
      { category_id: 4, category_image: 'https://i.ibb.co/nsF87qjD/pexels-dhanno-31874438.jpg', category_name: 'Electronics' },
      { category_id: 5, category_image: 'https://i.ibb.co/SwqHnmns/pexels-dhanno-20690508.jpg', category_name: 'clothe' },
      
   ]

   return (
      <div className='container-ecommerce my-20'>
         <h1 className=' my-5 text-2xl  text-center font-semibold'>TOP COLLECTION</h1>
         {/* <Separator className="my-4 bg-black" /> */}
         <div className='hidden lg:grid xl:grid-cols-5  lg:grid-cols-3  gap-5'>
            {category?.map((item, idx) => (
               <Link href={`/shop/${item.category_id}`} key={idx} className=' relative product_card hover:shadow-2xl'>
                  <Image style={{width:'100%'}}
                     width={500}
                     height={300}
                     src={item.category_image}
                     alt={item.category_name}
                     className='aspect-[2/3]'
                  />
                  <div className='category p-2 flex justify-between bg-white absolute bottom-0 left-0 w-full'>
                     <h1 className='text-center'>Category Name</h1>
                  </div>
               </Link>


            ))}
         </div>
         <VerticalGallery2/>
         <HorizontalGallery/>
      </div>
   )
}

export default ProductCollections;