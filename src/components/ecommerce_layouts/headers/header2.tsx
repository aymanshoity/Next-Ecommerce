"use client";
import * as React from "react"
import Link from "next/link"
import MenuSection from "./_components/menu_section"
import MobileMenu from "./_components/mobile_menu"
import AuthBar from "./_components/auth_bar"
import { MenuProps } from "./_components/types";


export default function Header2({ navMenu,sidebarMenu }: MenuProps) {
 console.log(navMenu)
  return (

    <nav className="bg-white shadow-md w-full " aria-label="Global">
      <div className=" container-ecommerce relative flex flex-row  items-center gap-5  h-20 " aria-label="Global">
        {/* logo+ mobile menu */}
        <div className="flex flex-row items-center justify-start gap-4  h-full">
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={navMenu} sidebarMenu={sidebarMenu} />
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


