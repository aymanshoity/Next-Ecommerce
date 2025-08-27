"use client"
import Link from "next/link";
import MenuSection from "./_components/menu_section";
import MobileMenu from "./_components/mobile_menu";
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
export default function Header1({ navMenu, sidebarMenu }: HeaderProps) {

  return (
    <nav className="bg-white w-full ">
      <div className=" container-ecommerce  relative flex flex-row  items-center justify-between  h-20  " aria-label="Global">
        {/* logo */}

        <div className="flex flex-row items-center justify-start lg:flex-1 gap-4  h-full">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden  h-auto min-h-[40px] flex items-center">

            <MobileMenu navMenu={sidebarMenu} />
          </div>

          {/* Logo */}
          <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
            LOGO
          </Link>
        </div>

        <div className="flex mr-8 h-full">
          <MenuSection navMenu={navMenu} />
        </div>
        <AuthBar />


      </div>
    </nav>
  )
}
