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





function PublicLayout({ children }: { children: ReactNode }) {
  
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