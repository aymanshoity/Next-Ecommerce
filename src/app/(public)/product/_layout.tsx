import React from 'react'
import { Metadata } from 'next'
import {  getSingleProduct } from '@/actions/productActions'
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}): Promise<Metadata> {
  console.log(params)
  const { id } = await params
  const product = await getSingleProduct({ id: Number(id) })
  console.log(product)
  return {
    title: product?.meta_title,
    description: product?.meta_description,
    openGraph: {
      title: product?.meta_title,
      description: product?.meta_description,
      images: product?.images[0]?.image,
      url: `https://next-ecommerce-five-wheat.vercel.app/product/${id}`
    },
    twitter: {
      title: product?.meta_title,
      description: product?.meta_description,
      images: product?.images[0]?.image,
      card: 'summary_large_image',
      creator: 'The ICT Hub'
    }
  }
}
function ProductPageLayout({children}:any) {
  return (
    <div>{children}</div>
  )
}

export default ProductPageLayout