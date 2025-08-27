

import * as React from "react";
import Link from "next/link";
import MenuSection2 from "./_components/menu_section2";
import MobileMenu from "./_components/mobile_menu";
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
export default function Header5({navMenu,sidebarMenu}: HeaderProps) {
 
  return (
    <nav className=" bg-white  shadow-md">
    <div className=" container-ecommerce relative flex flex-row  items-center justify-between  h-20 ">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="flex items-center gap-4 h-full">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
          <MobileMenu navMenu={sidebarMenu}/>
        </div>

        {/* Logo */}
        <Link href="/" className="lg:text-2xl md:text-xl font-semibold">
          LOGO
        </Link>
        {/* Center - Desktop Menu */}
        <div className="hidden  lg:flex  z-10  h-full  ">
        <MenuSection2 navMenu={navMenu}/>
      </div>
      </div>



      {/* Right Side - Button */}
      <AuthBar />
    </div>
    </nav>
  );
}
