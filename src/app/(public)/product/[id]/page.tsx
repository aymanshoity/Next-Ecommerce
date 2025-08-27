import React from 'react'

import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs'
import ImportProductLayout from '@/components/ecommerce_layouts/product/importProductLayout'






async function Product({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params
  
 
  return (
    <div className='component-gap'>
       <Breadcrumbs 
          routeArray={[
            { label: 'Product', href: `/product` },
            { label: `${id}`, href: `/product/${id}` },
          ]}
        />
      <div className='md:mt-10 mt-5'>
      <ImportProductLayout id={id}/>
      </div>
    </div>
  )
}

export default Product