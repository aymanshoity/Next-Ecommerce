
import ImportShopLayout from '@/components/ecommerce_layouts/shops/importShopLayout'
import React from 'react'
import { Suspense } from 'react'



function Shop() {
  

  return (
    <Suspense>
      <div className='component-gap'>
        
        <ImportShopLayout/>
      </div>
    </Suspense>
  )
}

export default Shop