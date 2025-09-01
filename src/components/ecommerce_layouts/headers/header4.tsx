


import * as React from "react";
import Link from "next/link";
// import { Button } from "@/components/ui/button";
import MobileMenu from "./_components/mobile_menu";
import MenuSection2 from "./_components/menu_section2";
import AuthBar from "./_components/auth_bar";
import { MenuProps } from "./_components/types";

export default function Header4({ navMenu ,sidebarMenu}: MenuProps) {
  // console.log(navMenu)
  return (
    <nav className=" bg-white   shadow-md">
    <div className=" container-ecommerce relative flex flex-row  items-center justify-between  h-20 ">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="hidden  lg:flex  z-10  h-full ">
        <MenuSection2 navMenu={navMenu} sidebarMenu={sidebarMenu}/>
      </div>

      {/* Center - Desktop Menu */}

      <div className="flex    items-center lg:justify-center justify-start  gap-4  ">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden">
          {/* <MobileMenu navMenu={sidebarMenu}/> */}
        </div>

        {/* Logo */}
        <Link className="lg:text-2xl md:text-xl font-semibold " href="/">
          LOGO
        </Link>
      </div>

      {/* Right Side - Button */}
   
        <AuthBar/>
      
    </div>
    </nav>
  );
}
