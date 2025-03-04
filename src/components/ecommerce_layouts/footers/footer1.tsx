import React from "react";

const Footer1: React.FC = () => {
  return (
    <footer className="border text-gray-400  px-10">


      {/* Copyright */}
      <div className=" flex lg:flex-row flex-col-reverse items-center justify-center lg:justify-between text-sm gap-4  my-8 ">
        <p className='text-center'>© {new Date().getFullYear()} Your Brand. All Rights Reserved.</p>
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
