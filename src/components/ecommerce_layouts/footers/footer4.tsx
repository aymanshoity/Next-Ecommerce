import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Footer1 from './footer1';
import NavItemsSubscription from './_components/nav_items_subscription';
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};
const Footer4: React.FC<FooterProps> = ({footerData}) => {
  return (
    <footer className="mt-20 pt-8 bg-[#eeeeee] ">
      <hr />
      <NavItemsSubscription footerData={footerData}/>
      <hr />
      {/* Copyright */}
      <Footer1 footerData={footerData}/>
    </footer>
  );
};

export default Footer4;
