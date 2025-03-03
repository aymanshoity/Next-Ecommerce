
import Link from "next/link";

import AuthBar from "./_components/auth_bar";
import MenuSection from "./_components/menu_section";
import { Button } from "@/components/ui/button";
import MobileSidebar from "./_components/mobile_sidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import MobileMenu from "./_components/mobile_menu";

export default async function Header1() {

  return (
    <nav className="bg-white w-full md:px-10 px-5 relative flex flex-row  items-center justify-between  h-20 shadow-md " aria-label="Global">
      {/* logo */}

      <div className="flex flex-row items-center justify-start lg:flex-1 gap-4  h-full">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
          {/* <MobileSidebar />

          <SidebarTrigger>
            {/* <Button variant="ghost" size="icon">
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
             <Menu />
          </SidebarTrigger> */}
          <MobileMenu/>
        </div>

        {/* Logo */}
        <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
          LOGO
        </Link>
      </div>

      <div className="flex lg:flex-1 h-full">
        <MenuSection />
      </div>
      <AuthBar />


    </nav>
  )
}
