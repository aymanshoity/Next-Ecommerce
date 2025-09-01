
import { Headset, Search } from 'lucide-react';
import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import MobileMenu from './_components/mobile_menu';
import AuthBar from './_components/auth_bar';
import MenuSection6 from './_components/menu_section6';
import MenuSection from './_components/menu_section';
import { MenuProps } from "./_components/types";

export default function Header9({ navMenu ,sidebarMenu}: MenuProps) {

  return (
    <nav className='bg-white  shadow-md'>

      <div className="container-ecommerce relative flex flex-row  items-center justify-between bg-background h-20 ">
        {/* Left Side - Mobile Menu & Logo */}
        <div className="flex items-center gap-4 ">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={navMenu} sidebarMenu={sidebarMenu} />
          </div>

          {/* Logo */}
          <Link href="/" className="lg:text-2xl md:text-xl font-semibold">
            LOGO
          </Link>
        </div>

        {/* Center - Desktop Menu */}
         <MenuSection navMenu={navMenu}/>

        {/* Right Side - Button */}
        <div className=''>
        <div className='lg:flex hidden flex-row items-center  gap-5 '>
          <Headset className='size-10'/>
          <div className='flex flex-col items-start justify-center gap-1'>
          <span className='text-sm'><span className='font-semibold'>Support</span>: (+800) 856 800 604</span>
          <span className='text-xs'><span className='font-semibold'>Email</span>: info@electro.com</span>
          </div>
          
        </div>
        <div className='lg:hidden'>
        <AuthBar />
        </div>
        </div>
       
      </div>
      {/* <SubHeader2 /> */}
      <MenuSection6 navMenu={navMenu} sidebarMenu={sidebarMenu} />
    </nav>
  );
}
