import * as React from "react";
import Link from "next/link";
import SimpleDropdown from "./simple_dropdown";
import MegaMenu from "./mega_menu";

type MenuProps ={
 navMenu: {
    title: string;
    value: string;
    path: string;
    menuType:string;
    children: {
      title: string;
      value: string;
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[];
};
// type Props = {}


function MenuSection4({ navMenu }: MenuProps) {
  const half = Math.ceil(navMenu.length / 2);
const firstHalf = navMenu.slice(0, half);
const secondHalf = navMenu.slice(half);
// console.log(navMenu)
  return (

    <ul className="flex gap-5 text-sm font-medium   ">
       
      {firstHalf.map((menu, idx) => (
        <li key={idx} className=" group flex flex-col items-center justify-center ">
          {menu?.menuType == 'none' && <Link href={menu.path} className="hover:underline">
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
        <Link href="/" className="text-2xl font-semibold flex flex-col items-center justify-center">
          LOGO
        </Link>
         
      {secondHalf.map((menu, idx) => (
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

export default MenuSection4