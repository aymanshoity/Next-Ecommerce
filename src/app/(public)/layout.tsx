
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import Header1 from '@/components/ecommerce_layouts/headers/header'
import Footer1 from '@/components/ecommerce_layouts/footers/footer1'
import Shop from '@/components/ecommerce_layouts/shops/shop'
import { ProductPage1 } from '@/components/ecommerce_layouts/product/product_page1'
import Shop2 from '@/components/ecommerce_layouts/shops/shop2'
import { ProductPage2 } from '@/components/ecommerce_layouts/product/product_page2'
import { ProductPage3 } from '@/components/ecommerce_layouts/product/product_page3'



import { ReactNode } from 'react';

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider defaultOpen={false} >
      <div className='w-full'>

        <Header1 />

        <div className='flex flex-col items-center justify-center border min-h-screen'>
         <ProductPage1/>
          {children}
        </div>
        <Footer1 />

      </div>
    </SidebarProvider>

  )
}

export default PublicLayout