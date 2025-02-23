import React from "react";

const Footer1: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 px-10">
     

      {/* Copyright */}
      <div className="flex lg:flex-row flex-col-reverse items-center justify-between text-sm  border-gray-700 gap-5 ">
         <div>© {new Date().getFullYear()} Your Brand. All Rights Reserved.</div>
         <div className="flex md:flex-row lg:gap-4 md:gap-5 flex-col items-center gap-5">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Help
            </a>
            <a href="#" className="hover:text-white">
              FAQ&apos;s
            </a>
            <a href="#" className="hover:text-white">
              Contact
            </a>
          </div>
        
      </div>
    </footer>
  );
};

export default Footer1;
