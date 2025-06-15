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
const navSideBarElectronicsMenu = [
  {
    title: "Mobile Phones",
    path: "/category/mobile_phones",
    quantity: 120,
    children: [
      { title: "Apple", path: "/category/mobile_phones/apple", quantity: 25, children: [] },
      { title: "Samsung", path: "/category/mobile_phones/samsung", quantity: 30, children: [] },
      { title: "Xiaomi", path: "/category/mobile_phones/xiaomi", quantity: 15, children: [] },
      { title: "OnePlus", path: "/category/mobile_phones/oneplus", quantity: 10, children: [] },
      { title: "Google", path: "/category/mobile_phones/google", quantity: 8, children: [] },
      { title: "Realme", path: "/category/mobile_phones/realme", quantity: 12, children: [] },
    ],
  },
  {
    title: "Laptops",
    path: "/category/laptops",
    quantity: 90,
    children: [
      { title: "Apple", path: "/category/laptops/apple", quantity: 18, children: [] },
      { title: "Dell", path: "/category/laptops/dell", quantity: 15, children: [] },
      { title: "HP", path: "/category/laptops/hp", quantity: 12, children: [] },
      { title: "Lenovo", path: "/category/laptops/lenovo", quantity: 14, children: [] },
      { title: "Asus", path: "/category/laptops/asus", quantity: 10, children: [] },
      { title: "MSI", path: "/category/laptops/msi", quantity: 8, children: [] },
      { title: "Acer", path: "/category/laptops/acer", quantity: 13, children: [] },
    ],
  },
  {
    title: "Televisions",
    path: "/category/televisions",
    quantity: 60,
    children: [
      { title: "Samsung", path: "/category/televisions/samsung", quantity: 14, children: [] },
      { title: "LG", path: "/category/televisions/lg", quantity: 10, children: [] },
      { title: "Sony", path: "/category/televisions/sony", quantity: 12, children: [] },
      { title: "TCL", path: "/category/televisions/tcl", quantity: 8, children: [] },
      { title: "Panasonic", path: "/category/televisions/panasonic", quantity: 9, children: [] },
      { title: "Hisense", path: "/category/televisions/hisense", quantity: 7, children: [] },
    ],
  },
  {
    title: "Tablets",
    path: "/category/tablets",
    quantity: 40,
    children: [
      { title: "Apple", path: "/category/tablets/apple", quantity: 12, children: [] },
      { title: "Samsung", path: "/category/tablets/samsung", quantity: 10, children: [] },
      { title: "Lenovo", path: "/category/tablets/lenovo", quantity: 7, children: [] },
      { title: "Microsoft", path: "/category/tablets/microsoft", quantity: 6, children: [] },
      { title: "Amazon", path: "/category/tablets/amazon", quantity: 5, children: [] },
    ],
  },
  {
    title: "Smart Watches",
    path: "/category/smart_watches",
    quantity: 35,
    children: [
      { title: "Apple", path: "/category/smart_watches/apple", quantity: 8, children: [] },
      { title: "Samsung", path: "/category/smart_watches/samsung", quantity: 7, children: [] },
      { title: "Garmin", path: "/category/smart_watches/garmin", quantity: 6, children: [] },
      { title: "Fitbit", path: "/category/smart_watches/fitbit", quantity: 5, children: [] },
      { title: "Fossil", path: "/category/smart_watches/fossil", quantity: 4, children: [] },
      { title: "Huawei", path: "/category/smart_watches/huawei", quantity: 5, children: [] },
    ],
  },
  {
    title: "Headphones & Earbuds",
    path: "/category/audio_devices",
    quantity: 50,
    children: [
      { title: "Sony", path: "/category/audio_devices/sony", quantity: 8, children: [] },
      { title: "Bose", path: "/category/audio_devices/bose", quantity: 7, children: [] },
      { title: "Apple", path: "/category/audio_devices/apple", quantity: 9, children: [] },
      { title: "Samsung", path: "/category/audio_devices/samsung", quantity: 6, children: [] },
      { title: "JBL", path: "/category/audio_devices/jbl", quantity: 5, children: [] },
      { title: "Sennheiser", path: "/category/audio_devices/sennheiser", quantity: 6, children: [] },
      { title: "Beats", path: "/category/audio_devices/beats", quantity: 4, children: [] },
      { title: "Beas", path: "/category/audio_devices/beas", quantity: 3, children: [] },
      { title: "Bats", path: "/category/audio_devices/bats", quantity: 2, children: [] },
    ],
  },
  {
    title: "Cameras",
    path: "/category/cameras",
    quantity: 32,
    children: [
      { title: "Canon", path: "/category/cameras/canon", quantity: 7, children: [] },
      { title: "Nikon", path: "/category/cameras/nikon", quantity: 6, children: [] },
      { title: "Sony", path: "/category/cameras/sony", quantity: 5, children: [] },
      { title: "Fujifilm", path: "/category/cameras/fujifilm", quantity: 4, children: [] },
      { title: "Panasonic", path: "/category/cameras/panasonic", quantity: 5, children: [] },
      { title: "GoPro", path: "/category/cameras/gopro", quantity: 5, children: [] },
    ],
  },
  {
    title: "Gaming Consoles",
    path: "/category/gaming_consoles",
    quantity: 18,
    children: [
      { title: "Sony (PlayStation)", path: "/category/gaming_consoles/sony", quantity: 7, children: [] },
      { title: "Microsoft (Xbox)", path: "/category/gaming_consoles/microsoft", quantity: 6, children: [] },
      { title: "Nintendo", path: "/category/gaming_consoles/nintendo", quantity: 5, children: [] },
    ],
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
              <HeaderComponent navMenu={navMenu}  sidebarMenu={navSideBarElectronicsMenu}/>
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