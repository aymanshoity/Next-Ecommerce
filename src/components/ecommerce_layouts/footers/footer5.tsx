import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Footer1 from './footer1';
// import Footer4 from './footer4';
import Subscription from './_components/subscription';
import FooterBanner from './_components/footer_banner';
import NavItems from './_components/nav_items';

const Footer5: React.FC = () => {
  return (
    <footer className=" pt-8">
      <FooterBanner />
      <div className="flex flex-col  items-center justify-center">

        <Subscription />
      </div>
      <NavItems/>
      <hr />
      {/* Copyright */}
      <Footer1 />
    </footer>
  );
};

export default Footer5;
