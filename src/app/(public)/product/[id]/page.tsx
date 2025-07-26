

import React from 'react'

import { ProductPages, ProductPagesKey } from '@/utils/components/component-list'
import userList from '../../../../../user.json'
import { get_single_products, getSingleProduct } from '@/actions/productActions/productActions'
import { Metadata } from 'next'
type ProductComponentProps = { id?: string }
export async function generateMetadata({ params }: { params: { "id": string } }):Promise<Metadata> {
   console.log(params)
   const { id } = await params
  const product =await getSingleProduct({ id: Number(id) })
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

function Product() {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ProductComponent = ProductPages[layout.product as ProductPagesKey] as React.FC<ProductComponentProps>;
  // const path=usePathname();
  // const id=path.split('/').pop()
  // console.log(id)
  return (
    <div className='container-ecommerce'>
      <ProductComponent />
    </div>
  )
}

export default Product;
