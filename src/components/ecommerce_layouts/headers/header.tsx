"use client"
import Link from "next/link";
import MenuSection from "./_components/menu_section";
import MobileMenu from "./_components/mobile_menu";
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
export default  function Header1({navMenu,sidebarMenu}: HeaderProps) {

  return (
    <nav className="bg-white shadow-md w-full ">
    <div className=" container relative flex flex-row  items-center justify-between  h-20  " aria-label="Global">
      {/* logo */}

      <div className="flex flex-row items-center justify-start lg:flex-1 gap-4  h-full">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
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
          <MobileMenu  navMenu={sidebarMenu}/>
        </div>

        {/* Logo */}
        <Link className="lg:text-2xl md:text-xl font-semibold" href="/">
          LOGO
        </Link>
      </div>

      <div className="flex lg:flex-1 h-full">
        <MenuSection navMenu={navMenu}/>
      </div>
      <AuthBar />


    </div>
    </nav>
  )
}
