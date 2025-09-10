"use client"
import React from 'react'
import { SidebarProvider, } from "@/components/ui/sidebar"
import userList from '../../../user.json'
import { Headers, HeaderKey, FooterKey, Footers } from '@/utils/components/component-list'
import { Provider } from 'react-redux';
import { ReactNode } from 'react';
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar';
import store, { persist } from '@/redux/store';
import CartSync from './_components/cart_sync'
import { Toaster } from "@/components/ui/sonner"
import { usePathname } from 'next/navigation'
import { PersistGate } from "redux-persist/integration/react";
import { fetchAllProductPages, fetchAllShops, fetchFooterMenusItems, fetchFooters, fetchHeaderMenusItems, fetchHeaders, fetchSidebarMenusItems, getFooterData, getHeaderData } from '@/actions/websiteActions/landingpageActions'
import { useQuery } from '@tanstack/react-query'
import Header1 from '@/components/ecommerce_layouts/headers/header'


const bottomNavMenu = [
  {
    title: "Home",
    path: "/",
    icon: 'House',
    menuType: "link",
  },
  {
    title: "Shop",
    path: "/shop",
    icon: 'Store',
    menuType: "link",
  },


  {
    title: "Cart",
    path: "/cart",
    icon: 'ShoppingCart',
    menuType: "link",
  },
  {
    title: "My Account",
    path: "/customer_dashboard",
    icon: 'User',
    menuType: "link",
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


function PublicLayout({ children }: { children: ReactNode }) {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const location = usePathname()
  const noNavbar = location.includes('invoice')
  const page = 1
  const pageSize = 10
  // header
  const { data: all_headers, isLoading } = useQuery({
    queryKey: ['all_headers', { page: Number(page), pageSize: Number(pageSize) }],
    queryFn: fetchHeaders
  });
  const { data: header_info, } = useQuery({
    queryKey: ['header_info'],
    queryFn: getHeaderData
  });
  // footer
  const { data: all_footers,  } = useQuery({
    queryKey: ['all_footers', { page: Number(page), pageSize: Number(pageSize) }],
    queryFn: fetchFooters
  });
  
  const { data: footer_info, } = useQuery({
    queryKey: ['all_footers'],
    queryFn: getFooterData
  });


  // Shop
  const { data: all_shops,  } = useQuery({
    queryKey: ['all_shops', { page: Number(page), pageSize: Number(pageSize) }],
    queryFn: fetchAllShops
  });

  // Product
  const { data: all_products,  } = useQuery({
    queryKey: ['all_products', { page: Number(page), pageSize: Number(pageSize) }],
    queryFn: fetchAllProductPages
  });
  const { data: all_header_menus,  } = useQuery({
    queryKey: ['all_header_menus', { id: 2}],
    queryFn: fetchHeaderMenusItems
  });
  const { data: all_footer_menus,  } = useQuery({
    queryKey: ['all_footer_menus', { id: 7}],
    queryFn: fetchFooterMenusItems
  });
  const { data: all_sidebar_menus,  } = useQuery({
    queryKey: ['all_sidebar_menus', { id: 8}],
    queryFn: fetchSidebarMenusItems
  });

  console.log(footer_info)
  // console.log(all_sidebar_menus)
// menu_items

  //  }
  const navMenu = [
    {
      title: "Home",
      value: "Home",
      path: "/",
      icon: 'House',
      menuType: "link",
      children: [],
    },
    {
      title: "Shop",
      value: "Shop",
      path: "/shop",
      icon: 'Store',
      menuType: "link",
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
          children: all_headers?.map((header: any) => ({
            title: header?.name, // or header?.title depending on your schema
            value: `${header?.id}`,
            path: `/`, // more dynamic
            children: []
          })) ?? []
         
        },
        {
          title: "Footer",
          value: "Footer",
          path: "/",
          children: all_footers?.map((footer: any) => ({
            title: footer?.name, // or footer?.title depending on your schema
            value: `${footer?.id}`,
            path: `/`, // more dynamic
            children: []
          })) ?? []
        },
        {
          title: "Shop",
          value: "Shop",
          path: "/shop",
          children: all_shops?.map((shop: any) => ({
            title: shop?.name, // or shop?.title depending on your schema
            value: `${shop?.id}`,
            path: `/shop`,
            children: []
          })) ?? []
        },
        {
          title: "Product Pages",
          value: "Product Pages",
          path: "/",
          children: all_products?.map((product: any) => ({
            title: product?.name, // or product?.title depending on your schema
            value: `${product?.id}`,
            path: `/product/19`, 
            children: []
          })) ?? []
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
      menuType: "link",
      children: [],
    },
    {
      title: "Contact",
      value: "Contact",
      path: "/contact",
      icon: 'Phone',
      menuType: "link",
      children: [],
    },
  ];
  const header_layout=String(header_info?.layout?.name).toLocaleLowerCase().replace(" ","")
  const footer_layout=String(footer_info?.layout?.name).toLocaleLowerCase().replace(" ","")
  console.log(footer_info?.layout?.name)
  const HeaderComponent =  header_layout && Headers[header_layout as HeaderKey]
    ? Headers[header_layout as HeaderKey]
    : () => <div>⚠ Missing Header ({header_layout})</div>;
  const FooterComponent =  footer_layout && Footers[footer_layout as FooterKey]
    ? Footers[footer_layout as FooterKey]
    : () => <div>⚠ Missing footer ({footer_layout})</div>;
  return (
    <Provider store={store}>
      <SidebarProvider defaultOpen={false} >

        {typeof window !== 'undefined' && persist && (
          <PersistGate loading={null} persistor={persist}>
            <div className='w-full'>
              {!noNavbar && (
                <HeaderComponent
                  navMenu={header_info?.primary_menu?.menu_items}
                  sidebarMenu={all_sidebar_menus?.menu_items}
                />
              )}
              
              <div className=' min-h-screen container-ecommerce'>
                <CartSync />
                {children}
                <Toaster />
              </div>
              {!noNavbar && <FooterComponent footerData={footer_info} />}
              <BottomBar navMenu={bottomNavMenu} />
            </div>
          </PersistGate>
        )}


      </SidebarProvider >
    </Provider>
  )
}


export default PublicLayout