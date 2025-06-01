import BasicCard from '@/components/ecommerce_layouts/shops/_components/basic-card'
import Image from 'next/image'
import React from 'react'

type Props = {}

function BasicCategory({}: Props) {
   const category=[
      {category_id:1, category_image:'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg' ,category_name:'Bag'},
      {category_id:2, category_image:'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg' ,category_name:'Model'},
      {category_id:3, category_image:'https://shordindu.com.bd/wp-content/uploads/2024/02/DSC04948-S-copy-1-600x600.jpg' ,category_name:'Baggy'},
      {category_id:4, category_image:'https://shordindu.com.bd/wp-content/uploads/2025/05/DSC04873-Edit-600x600.jpg' ,category_name:'Electronics'},
      {category_id:5, category_image:'https://shordindu.com.bd/wp-content/uploads/2024/03/DSC05251-copy-600x600.jpg' ,category_name:'clothe'},
      {category_id:6, category_image:'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07830-copy-600x600.jpg' ,category_name:'clothe'},
      
   ]
    
  return (
    <div className='w-[95%] mx-auto '>
      <h1 className='my-5 text-2xl'>Top Categories</h1>
      <div className='grid  lg:grid-cols-6 md:grid-cols-3  grid-cols-2 gap-5'>
         {category?.map((item, idx) => (
            <Image
               key={item.category_id}
               width={200}
               height={300}
               src={item.category_image}
               alt={item.category_name}
               className='aspect-3/4'
            />
         ))}
      </div>
    </div>
  )
}

export default BasicCategory