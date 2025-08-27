
import { Search } from 'lucide-react';
import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import MobileMenu from './_components/mobile_menu';
import MenuSection3 from './_components/menu_section3';
import AuthBar from './_components/auth_bar';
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
export default function Header7({ navMenu, sidebarMenu }: HeaderProps) {

  return (
    <nav className='bg-white  shadow-md'>

      <div className="container-ecommerce relative flex flex-row  items-center justify-between bg-background h-20 ">
        {/* Left Side - Mobile Menu & Logo */}
        <div className="flex  items-center gap-4 ">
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
        <div className="hidden lg:flex  items-center  h-full ">
          <input placeholder='search products' className="w-[400px] h-12 border-2   rounded-full p-2  font-medium" />
          <Button className="rounded-full -ml-12" type="submit" variant={"default"}>
            <Search className="text-white" />
          </Button>
        </div>

        {/* Right Side - Button */}
        <AuthBar />
      </div>
      {/* <SubHeader2 /> */}
      <MenuSection3 navMenu={navMenu} />
    </nav>
  );
}
