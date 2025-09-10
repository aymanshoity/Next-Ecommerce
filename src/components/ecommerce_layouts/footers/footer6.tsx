import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Subscription from './_components/subscription';
import FooterBanner from './_components/footer_banner';
import NavItemFlat from './_components/nav_item_flat';
import CopyRight from './_components/copyright';
import Socials from './_components/socials';
import { FooterProps } from "./_components/types";

interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const Footer6: React.FC<FooterDataProps> = ({footerData}) => {
  return (
    <footer className=" border  bg-[#eeeeee] ">
     
      {/* Copyright */}
      <div className="container-ecommerce py-8 flex lg:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm  border-gray-700 gap-5 ">
        <CopyRight footerData={footerData} />
        <NavItemFlat footerData={footerData} />
        <Socials footerData={footerData}/>

      </div>
    </footer>
  );
};

export default Footer6;
