import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";
import Subscription from './_components/subscription';
import FooterBanner from './_components/footer_banner';

const Footer3: React.FC = () => {
  return (
    <footer className=" py-8 ">
      <FooterBanner/>
      <div className="px-10">
        <Subscription/>
      </div>
      <hr />
      {/* Copyright */}
      <div className="px-10 mt-8 flex lg:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm  border-gray-700 gap-5 ">
         <p className='text-center'>© {new Date().getFullYear()} Your Brand. All Rights Reserved.</p>
         <div className="flex md:flex-row lg:gap-4 md:gap-5 flex-col items-center gap-5">
            <a href="#" className="">
              Privacy Policy
            </a>
            <a href="#" className="">
              Help
            </a>
            <a href="#" className="">
              FAQ&apos;s
            </a>
            <a href="#" className="">
              Contact
            </a>
          </div>
         <div className="flex flex-row lg:gap-4 md:gap-5  items-center gap-5">
            <a href="#" className="">
            <Facebook />
            </a>
            <a href="#" className="">
            <Linkedin />
            </a>
            <a href="#" className="">
            <Youtube />
            </a>
            <a href="#" className="">
            <Facebook />
            </a>
          </div>
        
      </div>
    </footer>
  );
};

export default Footer3;
