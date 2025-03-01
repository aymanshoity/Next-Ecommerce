import Header4 from '@/components/ecommerce_layouts/headers/header4'
import Header6 from '@/components/ecommerce_layouts/headers/header6'
// import Footer1 from '@/components/ecommerce_layouts/footers/footer1'
// import Footer2 from '@/components/ecommerce_layouts/footers/footer2'
// import Footer3 from '@/components/ecommerce_layouts/footers/footer3'
// import Footer4 from '@/components/ecommerce_layouts/footers/footer4'
import Footer5 from '@/components/ecommerce_layouts/footers/footer5'
import Header7 from '@/components/ecommerce_layouts/headers/header7'
// import Product1 from '@/components/ecommerce_layouts/product/product1'
import React from 'react'
import { SidebarProvider,  } from "@/components/ui/sidebar"
// import Header from "@/components/ecommerce_layouts/headers/header";
import Header3 from '@/components/ecommerce_layouts/headers/header3';
import Header5 from '@/components/ecommerce_layouts/headers/header5'
import Header2 from '@/components/ecommerce_layouts/headers/header2'
import Header8 from '@/components/ecommerce_layouts/headers/header8'
import Product6 from '@/components/ecommerce_layouts/product/product6'
import { Shop } from '@/components/ecommerce_layouts/productDetails/shop1'
import Product2 from '@/components/ecommerce_layouts/product/product2'
import Product1 from '@/components/ecommerce_layouts/product/product1'
// import Product3 from '@/components/ecommerce_layouts/product/product3'
// import Product4 from '@/components/ecommerce_layouts/product/product4'
//  import Product5 from '@/components/ecommerce_layouts/product/product5'
// import Product2 from '@/components/ecommerce_layouts/product/product2'


function PublicLayout({children}) {
  return (
    <SidebarProvider>
       <div className=''>
      {/* <Header2 /> */}
      {/* <Header3 /> */}
      {/* <Header4 />
      <Header5 /> */}
      {/* <Header6 /> */}
      {/* <Header7/> */}
      <Header8/>
      <div className='flex flex-col items-center justify-center border min-h-screen'>
        {/* <Shop/> */}
        <Product1/>
{children}
      </div>
      <Footer5/>
    </div>
    </SidebarProvider>
   
  )
}

export default PublicLayout