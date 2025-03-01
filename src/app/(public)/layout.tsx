// import Header4 from '@/components/ecommerce_layouts/headers/header4'
import Header6 from '@/components/ecommerce_layouts/headers/header6'
import Footer1 from '@/components/ecommerce_layouts/footers/footer1'
import Footer2 from '@/components/ecommerce_layouts/footers/footer2'
import Footer3 from '@/components/ecommerce_layouts/footers/footer3'
import Footer4 from '@/components/ecommerce_layouts/footers/footer4'
import Header7 from '@/components/ecommerce_layouts/headers/header7'
import React from 'react'
import Header from "@/components/ecommerce_layouts/headers/header";
import Header3 from '@/components/ecommerce_layouts/headers/header3';
import Header4 from '@/components/ecommerce_layouts/headers/header4';
import { ReactNode } from 'react';

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className=''>
      {/* <Header7 /> */}
      {/* <Header/>
      <Header3/>
      <Header4/>
      <Header6/> */}
      <Header7/>
      <div className='flex flex-col items-center justify-center border min-h-screen'>
        {children}
      </div>
      <Footer1/>
      {/* <Footer2/>
      <Footer3/>
      <Footer4/> */}
    </div>
  )
}

export default PublicLayout