import { Input } from "@/components/ui/input"

import * as React from "react";
import Link from "next/link";
import MobileMenu from "./_components/mobile_menu";
import MenuSection4 from "./_components/menu_section4";
import AuthBar from "./_components/auth_bar";

type HeaderProps ={
  navMenu: {
    title: string;
    path: string;
    menuType:string;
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
export default function Header6({navMenu,sidebarMenu}: HeaderProps) {
 
  return (
    <nav className=" bg-white   shadow-md">
    <div className=" container-ecommerce relative flex flex-row  items-center justify-between  h-20 ">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="flex flex-row items-center justify-start  gap-4  h-full ">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
          <MobileMenu navMenu={sidebarMenu}/>
        </div>
        <Link className="lg:hidden  lg:text-2xl md:text-xl font-semibold" href="/">
          LOGO
        </Link>
        {/* Search Filter */}
        <Input className="w-[300px] hidden lg:flex   " type="text" placeholder="Search Product..." />
      </div>

      {/* Center - Desktop Menu */}
      <div className="hidden lg:flex   h-full">
      <MenuSection4 navMenu={navMenu}/>
      </div>

      {/* Right Side - Button */}
      <AuthBar />
    </div>
    </nav>
  );
}
