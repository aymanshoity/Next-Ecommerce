import Image from 'next/image'
import React from 'react'

type Props = {}

function TechOffer({}: Props) {
    const category = [
      { category_id: 1, category_image: '/electronic_product_icons/offer3.png', category_name: 'Bag' },
      { category_id: 2, category_image: '/electronic_product_icons/offer2.png', category_name: 'Model' },
   
   ]
  return (
     <div className='container-ecommerce w-full grid lg:grid-cols-2 grid-cols-1 lg:gap-5'>
            {
              category?.map(item => (
                <Image style={{width:'100%'}}
                  key={item.category_id}
                  width={500}
                  height={350}
                  className='app rounded-md h-[350px] '
                  src={item.category_image}
                  alt={item.category_name}
                />
              ))
            }
          </div>
  )
}

export default TechOffer