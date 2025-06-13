"use client"
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import userList from '../../../user.json'
import { Headers, Footers, HeaderKey, FooterKey } from '@/utils/components/component-list'
import { Provider } from 'react-redux';

import { PersistGate } from "redux-persist/integration/react";
const navMenu = [
  {
    title: "Home",
    path: "/",
    icon: 'House',
    menuType: "none",
    children: [],
  },
  {
    title: "Shop",
    path: "/shop",
    icon: 'Store',
    menuType: "none",
    children: [],
    // menuType: "megaMenu",
    // children: [
    //   {
    //     title: "Men",
    //     path: "/shop/men",
    //     children: [
    //       {
    //         title: "T-Shirts",
    //         path: "/shop/men/t-shirts",
    //         children: [],
    //       },
    //       {
    //         title: "Jeans",
    //         path: "/shop/men/jeans",
    //         children: [],
    //       },
    //     ],
    //   },
    //   {
    //     title: "Women",
    //     path: "/shop/women",
    //     children: [
    //       {
    //         title: "Dresses",
    //         path: "/shop/women/dresses",
    //         children: [],
    //       },
    //       {
    //         title: "Shoes",
    //         path: "/shop/women/shoes",
    //         children: [],
    //       },
    //     ],
    //   },
    // ],
  },
  {
    title: "Categories",
    path: "/categories",
    icon: 'List',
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
    icon: 'FileText',
    menuType: "none",
    children: [],
  },
  {
    title: "Contact",
    path: "/contact",
    icon: 'Phone',
    menuType: "none",
    children: [],
  },
];

const footerData = [
  {
    type: "socialLinks",
    links: [
      { name: "Facebook", url: "https://facebook.com/yourcompany" },
      { name: "Youtube", url: "https://youtube.com/yourcompany" },
      { name: "Instagram", url: "https://instagram.com/yourcompany" },
      { name: "Linkedin", url: "https://linkedin.com/company/yourcompany" },
    ],
  },
  {
    type: "pageRoutes",
    routes: [
      { name: "Home", url: "/" },
      { name: "About Us", url: "/about" },
      { name: "Services", url: "/services" },
      { name: "Blog", url: "/blog" },
      { name: "Privacy Policy", url: "/privacy-policy" },
      { name: "Help", url: "/help" },
      { name: "FAQ's", url: "/faqs" },
      { name: "Contact", url: "/contact" },
    ],
  },
  {
    type: "subscription",
    placeholder: "Enter your email",
    buttonText: "Subscribe",
    actionUrl: "/subscribe", // endpoint where the form submits
  },
  {
    type: "companyInfo",
    companyName: "YourCompany Inc.",
    address: "123 Main Street, City, Country",
    email: "info@yourcompany.com",
    phone: "+1 (123) 456-7890",
  },
  {
    type: "text",
    content: `© ${new Date().getFullYear()} YourCompany Inc. All rights reserved`,
  },
];

import { ReactNode } from 'react';
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar';
import store, { persist } from '@/redux/store';
import CartSync from './_components/cart_sync'
import { Toaster } from "@/components/ui/sonner"
function PublicLayout({ children }: { children: ReactNode }) {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const HeaderComponent = Headers[layout.header as HeaderKey];
  const FooterComponent = Footers[layout.footer as FooterKey];
  return (
    <Provider store={store}>
      <SidebarProvider defaultOpen={false} >

        {typeof window !== 'undefined' && persist ? (
          <PersistGate loading={null} persistor={persist}>
            <div className='w-full'>
              <HeaderComponent navMenu={navMenu} />
              <div className=' min-h-screen w-full'>
                <CartSync />
                {children}
                <Toaster />
              </div>
              <FooterComponent footerData={footerData} />
              <BottomBar navMenu={navMenu} />
            </div>
          </PersistGate>
        ) : (
          <div className='w-full'>
            <div className=' min-h-screen w-full'>
              <CartSync />
              {children}
            </div>
            <FooterComponent footerData={footerData} />
            <BottomBar navMenu={navMenu} />


          </div>
        )}


      </SidebarProvider >
    </Provider>
  )
}

export default PublicLayout