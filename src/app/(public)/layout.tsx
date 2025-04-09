
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import Header1 from '@/components/ecommerce_layouts/headers/header'
import Footer1 from '@/components/ecommerce_layouts/footers/footer1'
import userList from '../../../user.json'
import { Headers,Footers } from '@/utils/components/component-list'



import { ReactNode } from 'react';

function PublicLayout({ children }: { children: ReactNode }) {
  const email= 'john.doe@gmail.com'
  const layout=userList[email]
  const HeaderComponent=Headers[layout.header];
  const FooterComponent=Footers[layout.footer];
  return (
    <SidebarProvider defaultOpen={false} >
      <div className='w-full'>

        {/* <Header1 /> */}
         <HeaderComponent/>
        <div className=' min-h-screen w-full'>
        
          {children}
        </div>
        <FooterComponent/>
        {/* <Footer1 /> */}

      </div>
    </SidebarProvider>

  )
}

export default PublicLayout