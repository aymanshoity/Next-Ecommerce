"use client"
import { ProductPage1 } from '@/components/ecommerce_layouts/product/product_page1'
import { ProductPage2 } from '@/components/ecommerce_layouts/product/product_page2'
import { ProductPage3 } from '@/components/ecommerce_layouts/product/product_page3'
import { ProductPage4 } from '@/components/ecommerce_layouts/product/product_page4'
import { ProductPage5 } from '@/components/ecommerce_layouts/product/product_page5'
import React from 'react'



function Product() {
  return (
    <div >
      <ProductPage1/>
      <ProductPage2/>
      <ProductPage3/>
      <ProductPage4/>
      <ProductPage5/>
    </div>
  )
}

export default Product