import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Subscription from './_components/subscription';
import FooterBanner from './_components/footer_banner';
import Socials from './_components/socials';
import NavItemFlat from './_components/nav_item_flat';
import CopyRight from './_components/copyright';
import { FooterProps } from "./_components/types";

interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const Footer3: React.FC<FooterDataProps> = ({ footerData }) => {
  // console.log(footerData)
  return (
    <footer className=" pt-8 bg-[#eeeeee]  ">
      <FooterBanner />
      <div className="px-10">
        <Subscription />
      </div>
      <hr />
      {/* Copyright */}
      <div className=" text-gray-600 container-ecommerce  flex xl:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm py-8  gap-5 ">
        <CopyRight footerData={footerData} />
        <NavItemFlat footerData={footerData} />
         <Socials footerData={footerData} />

      </div>
    </footer>
  );
};

export default Footer3;
