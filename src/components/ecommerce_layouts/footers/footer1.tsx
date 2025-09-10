import React from "react";

import CopyRight from "./_components/copyright";
import { FooterProps } from "./_components/types";
import NavItemFlat from "./_components/nav_item_flat";


interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const Footer1: React.FC<FooterDataProps> = ({ footerData }) => {
  return (
    <footer className="w-full bg-[#eeeeee] ">
    <div className="h-fit container-ecommerce  flex lg:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm gap-4 py-8">
      <CopyRight footerData={footerData} />
      <NavItemFlat footerData={footerData} />

    </div>
    </footer>
  );
};

export default Footer1;
