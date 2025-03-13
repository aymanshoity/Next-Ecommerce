
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import Header1 from '@/components/ecommerce_layouts/headers/header'
import Footer1 from '@/components/ecommerce_layouts/footers/footer1'




import { ReactNode } from 'react';

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider defaultOpen={false} >
      <div className='w-full'>

        <Header1 />

        <div className=' min-h-screen w-full'>
        
          {children}
        </div>
        <Footer1 />

      </div>
    </SidebarProvider>

  )
}

export default PublicLayout