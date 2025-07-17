"use client"

import React from 'react'

import {  ProductPages ,ProductPagesKey} from '@/utils/components/component-list'
import userList from '../../../../../user.json'
import { usePathname } from 'next/navigation'
type ProductComponentProps = { id?: string }

function Product() {
  const email= 'john.doe@gmail.com'
  const layout=userList[email]
  const ProductComponent = ProductPages[layout.product as ProductPagesKey] as React.FC<ProductComponentProps>;
  const path=usePathname();
  const id=path.split('/').pop()
  // console.log(id)
  return (
    <div className='container-ecommerce'>
    <ProductComponent id={id}/>
    </div>
  )
}

export default Product;
