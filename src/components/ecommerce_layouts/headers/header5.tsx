

import * as React from "react";
import Link from "next/link";
import MenuSection2 from "./_components/menu_section2";
import MobileMenu from "./_components/mobile_menu";
import AuthBar from "./_components/auth_bar";
import { MenuProps } from "./_components/types";

export default function Header5({ navMenu,sidebarMenu }: MenuProps) {
 
  return (
    <nav className=" bg-white  shadow-md">
    <div className=" container-ecommerce relative flex flex-row  items-center justify-between  h-20 ">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="flex items-center gap-4 h-full">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
          <MobileMenu navMenu={navMenu} sidebarMenu={sidebarMenu}/>
        </div>

        {/* Logo */}
        <Link href="/" className="lg:text-2xl md:text-xl font-semibold">
          LOGO
        </Link>
        {/* Center - Desktop Menu */}
        <div className="hidden  lg:flex  z-10  h-full  ">
        <MenuSection2 navMenu={navMenu} sidebarMenu={sidebarMenu}/>
      </div>
      </div>



      {/* Right Side - Button */}
      <AuthBar />
    </div>
    </nav>
  );
}
