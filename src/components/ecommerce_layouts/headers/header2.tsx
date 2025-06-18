"use client";
import * as React from "react"
import Link from "next/link"
import MenuSection from "./_components/menu_section"
import MobileMenu from "./_components/mobile_menu"
import AuthBar from "./_components/auth_bar"
type HeaderProps = {
  navMenu: {
    title: string;
    path: string;
    menuType: string;
    children: {
      title: string;
      path: string;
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

  return (

    <nav className="bg-white shadow-md w-full " aria-label="Global">
      <div className=" container relative flex flex-row  items-center gap-5  h-20 " aria-label="Global">
        {/* logo+ mobile menu */}
        <div className="flex flex-row items-center justify-start gap-4  h-full">
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={sidebarMenu} />
          </div>
          <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
            LOGO
          </Link>
        </div>
        <div className="flex flex-row flex-1 items-center justify-between  h-full    ">

          {/* web menu */}
          <div className="flex flex-1 w-full  h-full mr-8">
            <MenuSection navMenu={navMenu} />
          </div>
          <AuthBar />
        </div>




      </div>
    </nav>


  )
}


