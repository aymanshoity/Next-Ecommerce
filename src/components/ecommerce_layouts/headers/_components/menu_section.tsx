import * as React from "react";
import Link from "next/link";
import MegaMenu from "./mega_menu";
import SimpleDropdown from "./simple_dropdown";

type MenuItem = {
  id: number;
  name: string;
  url: string;
  type: string;
  is_mega_menu: boolean;
  children?: MenuItem[];
};

type MenuProps = {
  navMenu: MenuItem[];
};

function MenuSection({ navMenu }: MenuProps) {
  return (
    <ul className="hidden lg:flex flex-row justify-center gap-5 z-50 h-full text-sm font-medium">
      {navMenu?.map((menu) => (
        <li key={menu.id} className="group flex flex-col items-center justify-center">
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
  );
}

export default MenuSection;
