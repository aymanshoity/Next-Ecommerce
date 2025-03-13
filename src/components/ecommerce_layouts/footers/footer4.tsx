import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Footer1 from './footer1';
import NavItems from './_components/nav_items';

const Footer4: React.FC = () => {
  return (
    <footer className=" pt-8 ">
      <NavItems/>
      <hr />
      {/* Copyright */}
      <Footer1 />
    </footer>
  );
};

export default Footer4;
