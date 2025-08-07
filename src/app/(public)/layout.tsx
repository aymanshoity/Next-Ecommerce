"use client"
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import userList from '../../../user.json'
import { Headers,  HeaderKey, FooterKey, Footers } from '@/utils/components/component-list'
import { Provider } from 'react-redux';
import { ReactNode } from 'react';
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar';
import store, { persist } from '@/redux/store';
import CartSync from './_components/cart_sync'
import { Toaster } from "@/components/ui/sonner"
import { usePathname } from 'next/navigation'
import { PersistGate } from "redux-persist/integration/react";
const navMenu = [
  {
    title: "Home",
    value: "Home",
    path: "/",
    icon: 'House',
    menuType: "none",
    children: [],
  },
  {
    title: "Shop",
    value: "Shop",
    path: "/shop",
    icon: 'Store',
    menuType: "none",
    children: [],
  },
  {
    title: "Components",
    value: "Components",
    path: "/",
    icon: 'Store',
    menuType: "megaMenu",
    children: [
      {
        title: "Header",
        value: "Header",
        path: "/",
        children: [
          { title: "Header 1", value: "header1", path: "/", children: [] },
          { title: "Header 2", value: "header2", path: "/", children: [] },
          { title: "Header 3", value: "header3", path: "/", children: [] },
          { title: "Header 4", value: "header4", path: "/", children: [] },
          { title: "Header 5", value: "header5", path: "/", children: [] },
          { title: "Header 6", value: "header6", path: "/", children: [] },
          { title: "Header 7", value: "header7", path: "/", children: [] },
          { title: "Header 8", value: "header8", path: "/", children: [] },
          { title: "Header 9", value: "header9", path: "/", children: [] },
        ],
      },
      {
        title: "Footer",
        value: "Footer",
        path: "/",
        children: [
          { title: "Footer 1", value: "footer1", path: "/", children: [] },
          { title: "Footer 2", value: "footer2", path: "/", children: [] },
          { title: "Footer 3", value: "footer3", path: "/", children: [] },
          { title: "Footer 4", value: "footer4", path: "/", children: [] },
          { title: "Footer 5", value: "footer5", path: "/", children: [] },
          { title: "Footer 6", value: "footer6", path: "/", children: [] },
        ],
      },
      {
        title: "Shop",
        value: "Shop",
        path: "/shop",
        children: [
          { title: "Shop 1", value: "shop1", path: "/shop", children: [] },
          { title: "Shop 2", value: "shop2", path: "/shop", children: [] },
        ],
      },
      {
        title: "Product Pages",
        value: "Product Pages",
        path: "/",
        children: [
          { title: "Product Page 1", value: "product1", path: "/product/19", children: [] },
          { title: "Product Page 2", value: "product2", path: "/product/19", children: [] },
          { title: "Product Page 3", value: "product3", path: "/product/19", children: [] },
          { title: "Product Page 4", value: "product4", path: "/product/19", children: [] },
          { title: "Product Page 5", value: "product5", path: "/product/19", children: [] },
        ],
      },
      {
        title: "Product Tabs",
        value: "Product Tabs",
        path: "/shop",
        children: [
          { title: "Product Tab 1", value: "singleProductTab1", path: "/product/19", children: [] },
          { title: "Product Tab 2", value: "singleProductTab2", path: "/product/19", children: [] },
        ],
      },
      {
        title: "Cart",
        value: "Cart",
        path: "/shop",
        children: [
          { title: "Cart  Drawer", value: "cart_drawer", path: "/", children: [] },
          { title: "Cart  Page", value: "cart_page", path: "/cart", children: [] },
        ],
      },
      // {
      //   title: "Shop Filter",
      //   value: "Shop Filter",
      //   path: "/shop",
      //   children: [
      //     { title: "Product Tab 1", value: "product_tab_horizontal", path: "/shop", children: [] },
      //     { title: "Product Tab 2", value: "product_tab_vertical", path: "/shop", children: [] },
      //     { title: "Product Tab 2", value: "product_tab_vertical", path: "/shop", children: [] },
      //   ],
      // },
    ],
  },
  {
    title: "Categories",
    value: "Categories",
    path: "/categories",
    icon: 'List',
    menuType: "simpleDropdown",
    children: [
      { title: "Electronics", value: "Electronics", path: "/categories/electronics", children: [] },
      { title: "Books", value: "Books", path: "/categories/books", children: [] },
      { title: "Toys", value: "Toys", path: "/categories/toys", children: [] },
    ],
  },
  {
    title: "Blog",
    value: "Blog",
    path: "/blog",
    icon: 'FileText',
    menuType: "none",
    children: [],
  },
  {
    title: "Contact",
    value: "Contact",
    path: "/contact",
    icon: 'Phone',
    menuType: "none",
    children: [],
  },
];

const bottomNavMenu = [
  {
    title: "Home",
    path: "/",
    icon: 'House',
    menuType: "none",
  },
  {
    title: "Shop",
    path: "/shop",
    icon: 'Store',
    menuType: "none",
  },
  
 
  {
    title: "Cart",
    path: "/cart",
    icon: 'ShoppingCart',
    menuType: "none",
  },
  {
    title: "My Account",
    path: "/customer_dashboard",
    icon: 'User',
    menuType: "none",
  },
];
const navSideBarElectronicsMenu = [
    {
        "id": 100,
        "title": "Electronics",
        "slug": "electronics",
        "description": "All electronic devices and gadgets",
        "parent_id": null,
        "createdAt": "2025-01-15T10:00:00.000Z",
        "updatedAt": "2025-06-10T09:30:15.123Z",
        "children": [
            {
                "id": 101,
                "title": "Mobile Phones",
                "slug": "mobile-phones",
                "description": "Smartphones and feature phones",
                "parent_id": 100,
                "createdAt": "2025-01-16T11:15:30.456Z",
                "updatedAt": "2025-06-10T10:45:22.789Z",
                "children": [
                    {
                        "id": 1011,
                        "title": "Apple",
                        "slug": "apple-phones",
                        "description": "iPhone series",
                        "parent_id": 101,
                        "createdAt": "2025-02-01T09:20:10.111Z",
                        "updatedAt": "2025-06-05T14:30:45.678Z",
                        "value": 1011
                    },
                    {
                        "id": 1012,
                        "title": "Samsung",
                        "slug": "samsung-phones",
                        "description": "Galaxy series",
                        "parent_id": 101,
                        "createdAt": "2025-02-01T09:25:15.222Z",
                        "updatedAt": "2025-06-08T16:20:33.901Z",
                        "value": 1012
                    },
                    {
                        "id": 1013,
                        "title": "Xiaomi",
                        "slug": "xiaomi-phones",
                        "description": "Redmi and Mi series",
                        "parent_id": 101,
                        "createdAt": "2025-02-05T14:10:40.333Z",
                        "updatedAt": "2025-06-09T11:15:22.456Z",
                        "value": 1013
                    }
                ],
                "value": 101
            },
            {
                "id": 102,
                "title": "Laptops",
                "slug": "laptops",
                "description": "Portable computers",
                "parent_id": 100,
                "createdAt": "2025-01-17T12:30:45.789Z",
                "updatedAt": "2025-06-10T11:20:33.567Z",
                "children": [
                    {
                        "id": 1021,
                        "title": "Apple",
                        "slug": "macbooks",
                        "description": "MacBook series",
                        "parent_id": 102,
                        "createdAt": "2025-02-10T10:45:20.444Z",
                        "updatedAt": "2025-06-07T15:40:11.234Z",
                        "value": 1021
                    },
                    {
                        "id": 1022,
                        "title": "Dell",
                        "slug": "dell-laptops",
                        "description": "XPS and Inspiron series",
                        "parent_id": 102,
                        "createdAt": "2025-02-12T11:50:30.555Z",
                        "updatedAt": "2025-06-09T10:25:44.789Z",
                        "value": 1022
                    },
                    {
                        "id": 1023,
                        "title": "HP",
                        "slug": "hp-laptops",
                        "description": "Spectre and Envy series",
                        "parent_id": 102,
                        "createdAt": "2025-02-15T13:15:40.666Z",
                        "updatedAt": "2025-06-08T14:30:22.123Z",
                        "value": 1023
                    }
                ],
                "value": 102
            },
            {
                "id": 103,
                "title": "Televisions",
                "slug": "televisions",
                "description": "Smart TVs and displays",
                "parent_id": 100,
                "createdAt": "2025-01-18T14:45:50.901Z",
                "updatedAt": "2025-06-10T12:35:44.678Z",
                "children": [
                    {
                        "id": 1031,
                        "title": "Samsung",
                        "slug": "samsung-tvs",
                        "description": "QLED and Neo QLED",
                        "parent_id": 103,
                        "createdAt": "2025-02-20T15:20:10.777Z",
                        "updatedAt": "2025-06-06T16:45:33.456Z",
                        "value": 1031
                    },
                    {
                        "id": 1032,
                        "title": "LG",
                        "slug": "lg-tvs",
                        "description": "OLED and NanoCell",
                        "parent_id": 103,
                        "createdAt": "2025-02-22T16:25:20.888Z",
                        "updatedAt": "2025-06-07T17:50:44.789Z",
                        "value": 1032
                    },
                    {
                        "id": 1033,
                        "title": "Sony",
                        "slug": "sony-tvs",
                        "description": "BRAVIA series",
                        "parent_id": 103,
                        "createdAt": "2025-02-25T17:30:30.999Z",
                        "updatedAt": "2025-06-09T18:55:55.123Z",
                        "value": 1033
                    }
                ],
                "value": 103
            },
            {
                "id": 104,
                "title": "Audio Devices",
                "slug": "audio-devices",
                "description": "Headphones and speakers",
                "parent_id": 100,
                "createdAt": "2025-01-20T16:00:00.123Z",
                "updatedAt": "2025-06-10T13:40:55.901Z",
                "children": [
                    {
                        "id": 1041,
                        "title": "Sony",
                        "slug": "sony-audio",
                        "description": "Headphones and earbuds",
                        "parent_id": 104,
                        "createdAt": "2025-03-01T18:35:40.111Z",
                        "updatedAt": "2025-06-05T19:00:11.234Z",
                        "value": 1041
                    },
                    {
                        "id": 1042,
                        "title": "Bose",
                        "slug": "bose-audio",
                        "description": "Noise cancelling headphones",
                        "parent_id": 104,
                        "createdAt": "2025-03-03T19:40:50.222Z",
                        "updatedAt": "2025-06-07T20:05:22.345Z",
                        "value": 1042
                    },
                    {
                        "id": 1043,
                        "title": "JBL",
                        "slug": "jbl-audio",
                        "description": "Portable speakers",
                        "parent_id": 104,
                        "createdAt": "2025-03-05T20:45:00.333Z",
                        "updatedAt": "2025-06-09T21:10:33.456Z",
                        "value": 1043
                    }
                ],
                "value": 104
            }
        ],
        "value": 100
    },
    {
        "id": 200,
        "title": "Gaming",
        "slug": "gaming",
        "description": "Gaming consoles and accessories",
        "parent_id": null,
        "createdAt": "2025-02-10T12:00:00.456Z",
        "updatedAt": "2025-06-10T14:50:11.789Z",
        "children": [
            {
                "id": 201,
                "title": "Consoles",
                "slug": "gaming-consoles",
                "description": "Gaming consoles",
                "parent_id": 200,
                "createdAt": "2025-02-15T13:15:30.789Z",
                "updatedAt": "2025-06-10T15:55:22.123Z",
                "children": [
                    {
                        "id": 2011,
                        "title": "PlayStation",
                        "slug": "playstation",
                        "description": "Sony PlayStation",
                        "parent_id": 201,
                        "createdAt": "2025-03-10T14:20:40.444Z",
                        "updatedAt": "2025-06-06T16:00:33.567Z",
                        "value": 2011
                    },
                    {
                        "id": 2012,
                        "title": "Xbox",
                        "slug": "xbox",
                        "description": "Microsoft Xbox",
                        "parent_id": 201,
                        "createdAt": "2025-03-12T15:25:50.555Z",
                        "updatedAt": "2025-06-08T17:05:44.678Z",
                        "value": 2012
                    }
                ],
                "value": 201
            },
            {
                "id": 202,
                "title": "Accessories",
                "slug": "gaming-accessories",
                "description": "Controllers and headsets",
                "parent_id": 200,
                "createdAt": "2025-02-18T16:30:00.901Z",
                "updatedAt": "2025-06-10T16:10:33.234Z",
                "value": 202
            }
        ],
        "value": 200
    }
]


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


function PublicLayout({ children }: { children: ReactNode }) {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const location = usePathname()
  const noNavbar = location.includes('invoice') 
  const HeaderComponent = Headers[layout.header as HeaderKey];
  const FooterComponent = Footers[layout.footer as FooterKey];
  return (
    <Provider store={store}>
      <SidebarProvider defaultOpen={false} >

        {typeof window !== 'undefined' && persist && (
          <PersistGate loading={null} persistor={persist}>
            <div className='w-full'>
             {!noNavbar && (
               <HeaderComponent
                 navMenu={navMenu}
                 sidebarMenu={navSideBarElectronicsMenu.map((item: any) => ({
                   title: item.title,
                   path: `/categories/${item.slug}`,
                   quantity: item.children ? item.children.length : 0,
                   children: (item.children || []).map((child: any) => ({
                     title: child.title,
                     path: `/categories/${item.slug}/${child.slug}`,
                     children: (child.children || []).map((sub: any) => ({
                       title: sub.title,
                       path: `/categories/${item.slug}/${child.slug}/${sub.slug}`,
                       children: [],
                     })),
                   })),
                 }))}
               />
             )}
              <div className=' min-h-screen container-ecommerce'>
                <CartSync />
                {children}
                <Toaster />
              </div>
              {!noNavbar && <FooterComponent footerData={footerData} />}
              <BottomBar navMenu={bottomNavMenu} />
            </div>
          </PersistGate>
        ) } 


      </SidebarProvider >
    </Provider>
  )
}

export default PublicLayout