
import { Input } from "@/components/ui/input"
import * as React from "react";
import Link from "next/link";
import MobileMenu from "./_components/mobile_menu";
import MenuSection from "./_components/menu_section";
import AuthBar from "./_components/auth_bar";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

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
export default function Header8({navMenu,sidebarMenu}: HeaderProps) {

  return (
    <nav className="bg-white   shadow-md ">
    <div className="container-ecommerce relative bg-background   h-fit">
      <section className="my-3 hidden lg:flex items-center justify-center">
        {/* Logo */}
        <Link href="/" className=" text-center lg:text-2xl md:text-xl font-semibold ">
          LOGO
        </Link>
      </section>
      <section className="w-full h-16   grid lg:grid-cols-3 grid-cols-2  items-center justify-between  ">
        {/* Left Side - Mobile Menu & Logo */}
        <div className="flex flex-1 items-center gap-4 ">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden flex items-start gap-4">
            <MobileMenu navMenu={sidebarMenu}/>
          </div>
          <Link href="/" className="lg:hidden lg:text-2xl md:text-xl font-semibold">
            LOGO
          </Link>
          {/* Search Filter */}
          <div className="hidden lg:flex  items-center  ">
          <input placeholder='search products' className="w-[400px] bg-white h-10 border-2 border-black/20   rounded-full p-2  font-medium" />
          <Button className="rounded-full -ml-10" size={'sm'} type="submit" variant={"default"}>
            <Search className="text-white my-2"  size={3}/>
          </Button>
        </div>
        </div>

        {/* Center - Desktop Menu */}
        <div className="hidden  lg:flex justify-center z-10  h-full">
          <MenuSection navMenu={navMenu}/>
        </div>

        {/* Right Side - Button */}
        <AuthBar />
      </section>


    </div>
    </nav>
  );
}
