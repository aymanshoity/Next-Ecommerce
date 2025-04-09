import {  Shops} from '@/utils/components/component-list'
import userList from '../../../../user.json'
import React from 'react'



function Shop() {
  const email= 'john.doe@gmail.com'
  const layout=userList[email]
  const ShopComponent=Shops[layout.shop];
  return (
    <div>
      <ShopComponent/>
    </div>
  )
}

export default Shop