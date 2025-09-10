// import { Button } from "@/components/ui/button";
import React from "react";
import FooterBanner from "./_components/footer_banner";
import Footer1 from "./footer1";
import Subscription from "./_components/subscription";
import { FooterProps } from "./_components/types";

interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const Footer2: React.FC<FooterDataProps> = ({footerData}) => {
  return (
    <footer className="pt-8  bg-[#eeeeee] ">
       <FooterBanner/>
      <div className=" px-10">
        <Subscription/>
      </div>
      <hr />
      {/* Copyright */}
      <Footer1 footerData={footerData}/>
    </footer>
  );
};

export default Footer2;
