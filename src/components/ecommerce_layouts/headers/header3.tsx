import * as React from "react";
import Link from "next/link";
import MobileMenu from "./_components/mobile_menu";
import MenuSection4 from "./_components/menu_section4";
import AuthBar from "./_components/auth_bar";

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
export default function Header3({ navMenu, sidebarMenu }: HeaderProps) {


  return (
    <nav className="bg-white   shadow-md ">
      <div className=" container-ecommerce relative flex flex-row justify-between  items-center   h-20 ">
        {/* left--mobile menu */}
        <div className="flex flex-row items-center justify-start  gap-4  h-full">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
            <MobileMenu navMenu={sidebarMenu} />
          </div>

          {/* Logo */}
          <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
            LOGO
          </Link>
        </div>

        {/* Center - Desktop Menu */}
        <div className="hidden lg:flex z-10  h-full">
          <MenuSection4 navMenu={navMenu} />
        </div>

        {/* right */}
        <AuthBar />
      
    </div>
    </nav >
  );
}
