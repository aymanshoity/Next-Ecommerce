import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Subscription from './_components/subscription';
import FooterBanner from './_components/footer_banner';
import Socials from './_components/socials';
import NavItemFlat from './_components/nav_item_flat';
import CopyRight from './_components/copyright';
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};
const Footer3: React.FC<FooterProps> = ({ footerData }) => {
  // console.log(footerData)
  return (
    <footer className="mt-20 pt-8 bg-[#eeeeee]  container-ecommerce">
      <FooterBanner />
      <div className="px-10">
        <Subscription />
      </div>
      <hr />
      {/* Copyright */}
      <div className="w-full text-gray-400 px-10 mt-8 flex xl:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm   gap-5 ">
        <CopyRight footerData={footerData} />
        <NavItemFlat footerData={footerData} />
        <Socials footerData={footerData} />

      </div>
    </footer>
  );
};

export default Footer3;
