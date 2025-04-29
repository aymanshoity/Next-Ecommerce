
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import userList from '../../../user.json'
import { Headers,Footers, } from '@/utils/components/component-list'

const navMenu = [
  {
    title: "Home",
    path: "/",
    icon:'House',
    menuType: "none",
    children: [],
  },
  {
    title: "Shop",
    path: "/shop",
    icon:'Store',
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
    icon:'List',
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
    icon:'FileText',
    menuType: "none",
    children: [],
  },
  {
    title: "Contact",
    path: "/contact",
    icon:'Phone',
    menuType: "none",
    children: [],
  },
];



import { ReactNode } from 'react';
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar';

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
        <BottomBar navMenu={navMenu}/>
        <FooterComponent/>
        {/* <Footer1 /> */}

      </div>
    </SidebarProvider>

  )
}

export default PublicLayout