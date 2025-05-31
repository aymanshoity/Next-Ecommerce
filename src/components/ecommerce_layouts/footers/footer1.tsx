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
    <footer className="border text-gray-400  w-[85%] mx-auto  bg-[#eeeeee]">
      {/* Copyright */}
      <div className=" flex lg:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm gap-4  my-8 ">
        <CopyRight footerData={footerData} />
        <NavItemFlat footerData={footerData} />
      </div>
    </footer>
  );
};

export default Footer1;
