import { Shops, ShopPageFilters } from '@/utils/components/component-list'
import userList from '../../../../user.json'
import React from 'react'



function Shop() {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ShopComponent = Shops[layout.shop];
  const ShopPageFilterComponent = ShopPageFilters[layout.filter]
  return (
    <div className='mt-44'>

      <div className=' px-8 lg:px-10 h-fit flex flex-row justify-end my-5'>

        <ShopPageFilterComponent />


      </div>
      <ShopComponent />
    </div>
  )
}

export default Shop