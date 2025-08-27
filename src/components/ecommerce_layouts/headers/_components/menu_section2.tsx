import * as React from "react";
import Link from "next/link";
import SimpleDropdown from "./simple_dropdown";
import MegaMenu from "./mega_menu";
type MenuProps ={
 navMenu: {
    title: string;
    value: string;
    path: string;
    icon: string;
    is_active: boolean;
    menuType:string;
    children: {
      title: string;
      value: string;
      icon: string;
      is_active: boolean
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[];
};


function MenuSection2({ navMenu }: MenuProps) {
  // console.log(navMenu)
  return (

    <ul className="hidden lg:flex flex-row justify-start gap-5 border z-10 w-full  h-full  text-sm font-medium ">
     {navMenu?.map((menu, idx) => (
        <li key={idx} className=" group flex flex-col items-center justify-center ">
          {menu?.menuType == 'link' && <Link href='#' className="hover:underline">
            <p className="hover:underline">
              {menu?.title}</p>
          </Link>}
          {menu?.menuType == 'megaMenu' &&  <>
            <button className="hover:underline  h-full">{menu?.title}</button>
            <MegaMenu components={menu?.children} />
          </>}
          {menu?.menuType == 'simpleDropdown' && <>
            <button className="hover:underline  h-full">{menu?.title}</button>
            <SimpleDropdown components={menu?.children} />
          </>}
        </li>



      ))}
    </ul>

  )
}

export default MenuSection2