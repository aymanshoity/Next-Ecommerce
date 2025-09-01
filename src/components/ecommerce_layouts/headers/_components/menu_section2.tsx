import * as React from "react";
import Link from "next/link";
import SimpleDropdown from "./simple_dropdown";
import MegaMenu from "./mega_menu";
import { MenuProps } from "./types";


function MenuSection2({ navMenu }: MenuProps) {
  // console.log(navMenu)
  return (

    <ul className="hidden lg:flex flex-row justify-start gap-5 border z-10 w-full  h-full  text-sm font-medium ">
     {navMenu?.map((menu, idx) => (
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

export default MenuSection2