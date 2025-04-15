"use client"

import React from 'react'

import {  ProductPages} from '@/utils/components/component-list'
import userList from '../../../../../user.json'

function Product() {
  const email= 'john.doe@gmail.com'
  const layout=userList[email]
  const ProductComponent=ProductPages[layout.product];
  return (
    <div >
    <ProductComponent/>
    </div>
  )
}

export default Product;
