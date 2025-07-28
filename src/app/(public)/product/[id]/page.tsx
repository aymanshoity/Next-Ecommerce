import React from 'react'

import { ProductPages, ProductPagesKey } from '@/utils/components/component-list'
import userList from '../../../../../user.json'
import { get_single_products, getSingleProduct } from '@/actions/productActions/productActions'
import { Metadata } from 'next'
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs'

type ProductComponentProps = { id?: string }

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

async function Product({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ProductComponent = ProductPages[layout.product as ProductPagesKey] as React.FC<ProductComponentProps>
  
  return (
    <div className='component-gap'>
       <Breadcrumbs 
          routeArray={[
            { label: 'Product', href: `/product` },
            { label: `${id}`, href: `/product/${id}` },
          ]}
        />
      <div className='md:mt-10 mt-5'>
      <ProductComponent id={id} />
      </div>
    </div>
  )
}

export default Product