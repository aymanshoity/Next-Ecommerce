import { Shops, ShopPageFilters, ShopKey, ShopPageFilterKey } from '@/utils/components/component-list'
import userList from '../../../../user.json'
import React from 'react'
import { Suspense } from 'react'
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs'


function Shop() {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  console.log('Layout:', layout)
  const ShopComponent = Shops[layout.shop as ShopKey];
  const ShopPageFilterComponent = ShopPageFilters[layout.filter as ShopPageFilterKey];

  return (
    <Suspense>
      <div className='component-gap'>
        
        <ShopComponent />
      </div>
    </Suspense>
  )
}

export default Shop