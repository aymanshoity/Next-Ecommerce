"use client"

import { BasicProductPage } from '@/components/ecommerce_layouts/product/basic_product_page'
import { ClassicProductPage } from '@/components/ecommerce_layouts/product/classic_product_page'
import { ModernProductPage } from '@/components/ecommerce_layouts/product/modern_product_page'
import { SimpleProductPage } from '@/components/ecommerce_layouts/product/simple_product_page'
import { TilesProductPage } from '@/components/ecommerce_layouts/product/tiles_product_page'
import React from 'react'



function Product() {
  return (
    <div >
      <BasicProductPage/>
      <ClassicProductPage/>
      <SimpleProductPage/>
      <TilesProductPage/>
      <ModernProductPage/>
    </div>
  )
}

export default Product