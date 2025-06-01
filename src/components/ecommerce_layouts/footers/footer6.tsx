import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Footer1 from './footer1';
// import Footer4 from './footer4';
import Subscription from './_components/subscription';
import FooterBanner from './_components/footer_banner';
import NavItems from './_components/nav_items';
import Footer3 from './footer3';
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};
const Footer6: React.FC<FooterProps> = ({footerData}) => {
  return (
    <footer className="mt-20 pt-8 bg-[#eeeeee] ">
      <FooterBanner />
      <div className="flex flex-col  items-center justify-center">
        <Subscription />
      </div>
      <NavItems footerData={footerData}/>
      <hr />
      {/* Copyright */}
      <Footer1 footerData={footerData}/>
    </footer>
  );
};

export default Footer6;
