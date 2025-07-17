import Image from 'next/image'
import React from 'react'

type Props = {}

function Offer({}: Props) {
    const category = [
      { category_id: 1, category_image: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-2-copy.jpg', category_name: 'Bag' },
      { category_id: 2, category_image: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-4-copy.jpg', category_name: 'Model' },
   
   ]
  return (
    <div className='container-ecommerce w-full grid lg:grid-cols-2 grid-cols-1 lg:gap-5'>
        {
          category?.map(item => (
            <Image style={{width:'100%'}}
              key={item.category_id}
              width={500}
              height={200}
              className='app'
              src={item.category_image}
              alt={item.category_name}
            />
          ))
        }
      </div>
  )
}

export default Offer