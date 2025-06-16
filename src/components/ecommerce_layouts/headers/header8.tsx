
import { Input } from "@/components/ui/input"
import * as React from "react";
import Link from "next/link";
import MobileMenu from "./_components/mobile_menu";
import MenuSection from "./_components/menu_section";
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
export default function Header8({navMenu,sidebarMenu}: HeaderProps) {

  return (
    <nav className="w-full relative bg-background md:px-10 px-5  h-fit  shadow-md border">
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
            {/* <MobileSidebar/>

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

            <MobileMenu navMenu={sidebarMenu}/>
          </div>
          <Link href="/" className="lg:hidden lg:text-2xl md:text-xl font-semibold">
            LOGO
          </Link>
          {/* Search Filter */}
          <Input className="w-1/2 hidden  lg:flex " type="text" placeholder="Search Product..." />
        </div>

        {/* Center - Desktop Menu */}
        <div className="hidden  lg:flex justify-center z-10  h-full">
          <MenuSection navMenu={navMenu}/>
        </div>

        {/* Right Side - Button */}
        <AuthBar />
      </section>


    </nav>
  );
}
