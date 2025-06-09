"use client"
import { Shops, ShopPageFilters, ShopKey, ShopPageFilterKey } from '@/utils/components/component-list'
import userList from '../../../../../user.json'
import React from 'react'
import { Suspense } from 'react'
import { useParams } from 'next/navigation';


function Category() {
  const { slug } = useParams()
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ShopComponent = Shops[layout.shop as ShopKey];
  const ShopPageFilterComponent = ShopPageFilters[layout.filter as ShopPageFilterKey];

  return (
    <Suspense>
      <div className='mt-8 px-8 lg:px-10  '>
        <ShopComponent category={slug} />
      </div>
    </Suspense>
  )
}

export default Category