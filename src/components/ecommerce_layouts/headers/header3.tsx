import * as React from "react";
import Link from "next/link";
import MobileMenu from "./_components/mobile_menu";
import MenuSection4 from "./_components/menu_section4";
import AuthBar from "./_components/auth_bar";
import { MenuProps } from "./_components/types";

export default function Header3({ navMenu,sidebarMenu }: MenuProps) {


  return (
    <nav className="bg-white   shadow-md ">
      <div className=" container-ecommerce relative flex flex-row justify-between  items-center   h-20 ">
        {/* left--mobile menu */}
        <div className="flex flex-row items-center justify-start  gap-4  h-full">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={navMenu} sidebarMenu={sidebarMenu}/>
          </div>

          {/* Logo */}
          <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
            LOGO
          </Link>
        </div>

        {/* Center - Desktop Menu */}
        <div className="hidden lg:flex z-10  h-full">
          <MenuSection4 navMenu={navMenu} sidebarMenu={sidebarMenu}/>
        </div>

        {/* right */}
        <AuthBar />
      
    </div>
    </nav >
  );
}
