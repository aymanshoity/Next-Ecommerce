import { Shops, ShopPageFilters, ShopKey, ShopPageFilterKey } from '@/utils/components/component-list'
import userList from '../../../../user.json'
import React from 'react'
import { Suspense } from 'react'


function Shop() {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ShopComponent = Shops[layout.shop as ShopKey];
  const ShopPageFilterComponent = ShopPageFilters[layout.filter as ShopPageFilterKey];

  return (
    <Suspense>
      <div className='mt-4 container-ecommerce  '>
        {/* <h1 className=' text-2xl  font-semibold mb-10'>Our Shop</h1> */}
        {/* <div className=' px-8 lg:px-10 h-fit flex flex-row justify-end my-5'>

          <ShopPageFilterComponent />


        </div> */}
        <ShopComponent />
      </div>
    </Suspense>
  )
}

export default Shop