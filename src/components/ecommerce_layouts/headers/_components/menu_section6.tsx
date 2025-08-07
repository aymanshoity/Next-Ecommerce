import * as React from "react";
import Link from "next/link";
import SimpleDropdown from "./simple_dropdown";
import MegaMenu from "./mega_menu";
import AuthBar from "./auth_bar";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import Dropdown from "../../landing_page_layout/electronics/banner/Dropdown/dropdown";

type MenuProps = {
  navMenu: {
    title: string;
    value: string;
    path: string;
    menuType: string;
    children: {
      title: string;
      value: string;
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[];
};

function MenuSection6({ navMenu }: MenuProps) {
  console.log
  return (

    <div className="hidden bg-[#eeeeee]  lg:flex  z-100 w-full">
     
      <div className="container-ecommerce py-2 flex items-center justify-between">
        <Dropdown/>
        <div className="hidden lg:flex  items-center  ">
          <input placeholder='search products' className="w-[600px] bg-white h-10 border-2 border-black/20   rounded-full p-2  font-medium" />
          <Button className="rounded-full -ml-10" size={'sm'} type="submit" variant={"default"}>
            <Search className="text-white my-2"  size={3}/>
          </Button>
        </div>
        <AuthBar />
      </div>

    </div>

  )
}

export default MenuSection6