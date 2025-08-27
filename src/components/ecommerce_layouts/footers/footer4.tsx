import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Footer1 from './footer1';
import NavItemsSubscription from './_components/nav_items_subscription';
import { FooterProps } from './_components/types';
const Footer4: React.FC<FooterProps> = ({footerData}) => {
  return (
    <footer className=" pt-8 bg-[#eeeeee] ">
      <hr />
      <NavItemsSubscription footerData={footerData}/>
      <hr />
      {/* Copyright */}
      <Footer1 footerData={footerData}/>
    </footer>
  );
};

export default Footer4;
