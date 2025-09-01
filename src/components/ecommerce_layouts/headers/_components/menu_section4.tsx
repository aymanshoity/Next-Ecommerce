import * as React from "react";
import Link from "next/link";
import SimpleDropdown from "./simple_dropdown";
import MegaMenu from "./mega_menu";
import { MenuProps } from "./types";


function MenuSection4({ navMenu }: MenuProps) {
  const half = Math.ceil(navMenu?.length / 2);
const firstHalf = navMenu?.slice(0, half);
const secondHalf = navMenu?.slice(half);
// console.log(navMenu)
  return (

    <ul className="flex gap-5 text-sm font-medium   ">
       
      {firstHalf?.map((menu, idx) => (
        <li key={idx} className=" group flex flex-col items-center justify-center ">
          {menu.type === "link" && (
            <Link href={menu.url} className="hover:underline">
              {menu?.name}
            </Link>
          )}

          {menu.is_mega_menu && (
            <>
              <button
                className="hover:underline h-full"
                aria-haspopup="true"
                aria-expanded="false"
              >
                {menu.name}
              </button>
              <MegaMenu components={menu?.children ?? []} />
            </>
          )}

          {!menu.is_mega_menu && menu.children && menu.children.length > 0 && (
            <>
              <button
                className="hover:underline h-full"
                aria-haspopup="true"
                aria-expanded="false"
              >
                {menu.name}
              </button>
              <SimpleDropdown components={menu.children} />
            </>
          )}
        </li>



      ))}
        <Link href="/" className="text-2xl font-semibold flex flex-col items-center justify-center">
          LOGO
        </Link>
         
      {secondHalf?.map((menu, idx) => (
        <li key={idx} className=" group flex flex-col items-center justify-center ">
         {menu.type === "link" && (
            <Link href={menu.url} className="hover:underline">
              {menu.name}
            </Link>
          )}

          {menu.is_mega_menu && (
            <>
              <button
                className="hover:underline h-full"
                aria-haspopup="true"
                aria-expanded="false"
              >
                {menu.name}
              </button>
              <MegaMenu components={menu?.children ?? []} />
            </>
          )}

          {!menu.is_mega_menu && menu.children && menu.children.length > 0 && (
            <>
              <button
                className="hover:underline h-full"
                aria-haspopup="true"
                aria-expanded="false"
              >
                {menu.name}
              </button>
              <SimpleDropdown components={menu.children} />
            </>
          )}
        </li>



      ))}
        </ul>

  )
}

export default MenuSection4