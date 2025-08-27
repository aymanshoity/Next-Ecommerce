


import * as React from "react";
import Link from "next/link";
// import { Button } from "@/components/ui/button";
import MobileMenu from "./_components/mobile_menu";
import MenuSection2 from "./_components/menu_section2";
import AuthBar from "./_components/auth_bar";
type HeaderProps ={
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
export default function Header4({navMenu,sidebarMenu}: HeaderProps) {
  // console.log(navMenu)
  return (
    <nav className=" bg-white   shadow-md">
    <div className=" container-ecommerce relative flex flex-row  items-center justify-between  h-20 ">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="hidden  lg:flex  z-10  h-full ">
        <MenuSection2 navMenu={navMenu}/>
      </div>

      {/* Center - Desktop Menu */}

      <div className="flex    items-center lg:justify-center justify-start  gap-4  ">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden">
          <MobileMenu navMenu={sidebarMenu}/>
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
