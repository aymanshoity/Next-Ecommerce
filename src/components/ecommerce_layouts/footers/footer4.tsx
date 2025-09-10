import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Footer1 from './footer1';
import NavItemsSubscription from './_components/nav_items_subscription';
import { FooterProps } from "./_components/types";

interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const Footer4: React.FC<FooterDataProps> = ({footerData}) => {
  return (
    <footer className=" pt-8 bg-[#eeeeee] ">
   
      <NavItemsSubscription footerData={footerData}/>
      <hr />
      {/* Copyright */}
      <Footer1 footerData={footerData}/>
    </footer>
  );
};

export default Footer4;
