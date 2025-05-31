// import { Button } from "@/components/ui/button";
import React from "react";
import FooterBanner from "./_components/footer_banner";
import Footer1 from "./footer1";
import Subscription from "./_components/subscription";
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};
const Footer2: React.FC<FooterProps> = ({footerData}) => {
  return (
    <footer className="pt-8 mt-20 bg-[#eeeeee] ">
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
