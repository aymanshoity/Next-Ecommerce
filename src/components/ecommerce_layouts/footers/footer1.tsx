import React from "react";
import NavItemFlat from "./_components/nav_item_flat";
import CopyRight from "./_components/copyright";
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};
const Footer1: React.FC<FooterProps> = ({ footerData }) => {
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
