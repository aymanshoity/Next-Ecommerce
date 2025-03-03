

import * as React from "react";
import Link from "next/link";
import MenuSection2 from "./_components/menu_section2";
import MobileMenu from "./_components/mobile_menu";
import AuthBar from "./_components/auth_bar";

export default async function Header5() {
 
  return (
    <nav className="border bg-white w-full md:px-10 px-5 relative flex flex-row  items-center justify-between  h-20 shadow-md">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="flex items-center gap-4 h-full">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
          {/* <MobileSidebar />
        
                  <SidebarTrigger>
                  </SidebarTrigger> */}
          <MobileMenu />
        </div>

        {/* Logo */}
        <Link href="/" className="lg:text-2xl md:text-xl font-semibold">
          LOGO
        </Link>
        {/* Center - Desktop Menu */}
        <div className="hidden  lg:flex  z-10  h-full  ">
        <MenuSection2/>
      </div>
      </div>



      {/* Right Side - Button */}
      <AuthBar />
    </nav>
  );
}
