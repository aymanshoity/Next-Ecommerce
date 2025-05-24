"use client"

import React from 'react'

import {  ProductPages ,ProductPagesKey} from '@/utils/components/component-list'
import userList from '../../../../../user.json'
import { usePathname } from 'next/navigation'

function Product() {
  const email= 'john.doe@gmail.com'
  const layout=userList[email]
  const ProductComponent=ProductPages[layout.product as ProductPagesKey];
  const path=usePathname();
  const id=path.split('/').pop()
  console.log(id)
  return (
    <div >
    <ProductComponent id={id}/>
    </div>
  )
}

export default Product;
