
import { Headset, Search } from 'lucide-react';
import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import MobileMenu from './_components/mobile_menu';
import AuthBar from './_components/auth_bar';
import MenuSection6 from './_components/menu_section6';
import MenuSection from './_components/menu_section';
type HeaderProps = {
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
export default function Header9({ navMenu, sidebarMenu }: HeaderProps) {

  return (
    <nav className='bg-white  shadow-md'>

      <div className="container-ecommerce relative flex flex-row  items-center justify-between bg-background h-20 ">
        {/* Left Side - Mobile Menu & Logo */}
        <div className="flex items-center gap-4 ">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={sidebarMenu} />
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
      <MenuSection6 navMenu={navMenu} />
    </nav>
  );
}
