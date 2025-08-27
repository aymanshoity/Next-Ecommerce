import * as React from "react";
import Link from "next/link";
import MegaMenu from "./mega_menu";
import SimpleDropdown from "./simple_dropdown";


type MenuProps = {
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
function MenuSection({ navMenu }: MenuProps) {
  return (

    <ul className="hidden  lg:flex flex-row justify-center gap-5  z-50   h-full  text-sm font-medium ">

      {navMenu?.map((menu, idx) => (
        <li key={idx} className=" group flex flex-col items-center justify-center ">
          {menu?.menuType == 'link' && <Link href={menu.path} className="hover:underline">
            <p className="hover:underline">
              {menu.title}</p>
          </Link>}
          {menu?.menuType == 'megaMenu' &&  <>
            <button className="hover:underline  h-full">{menu.title}</button>
            <MegaMenu components={menu.children} />
          </>}
          {menu?.menuType == 'simpleDropdown' && <>
            <button className="hover:underline  h-full">{menu.title}</button>
            <SimpleDropdown components={menu?.children} />
          </>}
        </li>



      ))}
      {/* <li className=" group flex flex-col items-center justify-center ">
        <Link href="#" className="hover:underline">
          Item 1
        </Link>
      </li>
      <li className="group flex flex-col items-center justify-center ">
        <button className="hover:underline  h-full">Parent</button>
        <MegaMenu copmonents={components} />
      </li>

      <li className="flex flex-col items-center justify-center ">
        <Link href="#" className="hover:underline">
          Item 3
        </Link>
      </li>
      <li className="flex flex-col items-center justify-center ">
        <Link href="#" className="hover:underline">
          Item 4
        </Link>
      </li> */}
    </ul>

  )
}

export default MenuSection