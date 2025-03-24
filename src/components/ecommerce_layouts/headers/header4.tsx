


import * as React from "react";
import Link from "next/link";
// import { Button } from "@/components/ui/button";
import MobileMenu from "./_components/mobile_menu";
import AuthBar from "./_components/auth_bar";
import MenuSection2 from "./_components/menu_section2";

export default async function Header4() {

  return (
    <nav className="border bg-white w-full md:px-10 px-5 relative flex flex-row  items-center justify-between  h-20 shadow-md">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="hidden  lg:flex  z-10  h-full lg:w-1/3">
        <MenuSection2/>
      </div>

      {/* Center - Desktop Menu */}

      <div className="flex    items-center lg:justify-center justify-start  gap-4 lg:w-1/3 ">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden">
          {/* <MobileSidebar />
          
                    <SidebarTrigger>
                      <Button variant="ghost" size="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h8m-8 6h16"
                          />
                        </svg>
                      </Button>
                    </SidebarTrigger> */}
          <MobileMenu />
        </div>

        {/* Logo */}
        <Link className="lg:text-2xl md:text-xl font-semibold " href="/">
          LOGO
        </Link>
      </div>

      {/* Right Side - Button */}
   
        <AuthBar/>
      
    </nav>
  );
}
