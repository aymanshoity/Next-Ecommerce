
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import Header1 from '@/components/ecommerce_layouts/headers/header'
import Footer1 from '@/components/ecommerce_layouts/footers/footer1'
import userList from '../../../user.json'
import { Headers,Footers, } from '@/utils/components/component-list'

const navMenu = [
  {
    title: "Home",
    path: "/",
    menuType: "none",
    children: [],
  },
  {
    title: "Shop",
    path: "/shop",
    menuType: "megaMenu",
    children: [
      {
        title: "Men",
        path: "/shop/men",
        children: [
          {
            title: "T-Shirts",
            path: "/shop/men/t-shirts",
            children: [],
          },
          {
            title: "Jeans",
            path: "/shop/men/jeans",
            children: [],
          },
        ],
      },
      {
        title: "Women",
        path: "/shop/women",
        children: [
          {
            title: "Dresses",
            path: "/shop/women/dresses",
            children: [],
          },
          {
            title: "Shoes",
            path: "/shop/women/shoes",
            children: [],
          },
        ],
      },
    ],
  },
  {
    title: "Categories",
    path: "/categories",
    menuType: "simpleDropdown",
    children: [
      {
        title: "Electronics",
        path: "/categories/electronics",
        children: [],
      },
      {
        title: "Books",
        path: "/categories/books",
        children: [],
      },
      {
        title: "Toys",
        path: "/categories/toys",
        children: [],
      },
    ],
  },
  {
    title: "Blog",
    path: "/blog",
    menuType: "none",
    children: [],
  },
  {
    title: "Contact",
    path: "/contact",
    menuType: "none",
    children: [],
  },
];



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
         <HeaderComponent  navMenu={navMenu}/>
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