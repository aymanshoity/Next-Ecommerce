import * as React from "react";
import Link from "next/link";
import SimpleDropdown from "./simple_dropdown";
import MegaMenu from "./mega_menu";

type MenuProps ={
  navMenu: {
    title: string;
    path: string;
    menuType:string;
    children: {
      title: string;
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[];
};

function MenuSection3({ navMenu }: MenuProps) {
  console.log
  return (

    <ul className="hidden bg-black relative text-white lg:flex flex-row justify-start gap-5 px-10 h-10  z-100 w-full    text-sm font-medium ">
        {navMenu.map((menu, idx) => (
        <li key={idx} className=" group flex flex-col items-center justify-center ">
          {menu?.menuType == 'none' && <Link href='#' className="hover:underline">
            <p className="hover:underline">
              {menu.title}</p>
          </Link>}
          {menu?.menuType == 'megaMenu' &&  <>
            <button className="hover:underline  h-full">{menu.title}</button>
            <MegaMenu components={menu.children} />
          </>}
          {menu?.menuType == 'simpleDropdown' && <>
            <button className="hover:underline  h-full">{menu.title}</button>
            <SimpleDropdown components={menu.children} />
          </>}
        </li>



      ))}
    </ul>

  )
}

export default MenuSection3