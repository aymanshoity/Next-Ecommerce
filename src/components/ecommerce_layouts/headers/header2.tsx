"use client";
import * as React from "react"
import Link from "next/link"
import MenuSection from "./_components/menu_section"
import MobileMenu from "./_components/mobile_menu"
import AuthBar from "./_components/auth_bar"
type HeaderProps = {
  navMenu: {
    title: string;
    value: string;
    path: string;
    menuType: string;
    icon: string,
    is_active: boolean,
    children: {
      title: string;
      value: string;
      path: string;
      icon: string,
      is_active: boolean,
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[],
  sidebarMenu: {
    title: string
    path: string,
    quantity: number
    children: {
      title: string
      path: string
      children: any[]
    }[]
  }[];
};

export default function Header2({ navMenu, sidebarMenu }: HeaderProps) {
 console.log(navMenu)
  return (

    <nav className="bg-white shadow-md w-full " aria-label="Global">
      <div className=" container-ecommerce relative flex flex-row  items-center gap-5  h-20 " aria-label="Global">
        {/* logo+ mobile menu */}
        <div className="flex flex-row items-center justify-start gap-4  h-full">
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={sidebarMenu} />
          </div>
          <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
            LOGO
          </Link>
        </div>
        {/* web menu */}
        <div className="flex flex-row justify-center flex-1 w-full  h-full mr-8">
          <MenuSection navMenu={navMenu} />
        </div>

        <AuthBar />





      </div>
    </nav>


  )
}


