import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Youtube } from 'lucide-react';
import React from "react";

const Footer5: React.FC = () => {
  return (
    <footer className=" py-8 px-10">
      <div className="flex flex-col  items-center justify-center">
        <h1 className="text-2xl font-semibold">Join Our List</h1>
        <p className="md:text-left text-center my-5">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <div className="my-5 flex flex-row items-end justify-between lg:w-[70%]">
          <div className="relative w-full flex-1">
            <input className="peer h-[50px] border-b w-full  px-2 pt-4  focus:outline-none dark:bg-blue-500/20" type="text" id="navigate_ui_input_55" placeholder="" />
            <label className="absolute left-2 top-0.5 text-xs  duration-300 peer-placeholder-shown:left-2 peer-placeholder-shown:top-[50%] peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:left-2 peer-focus:top-0.5 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-black" htmlFor="navigate_ui_input_55">
              Enter Email
            </label>
          </div>
          <button className="group relative z-10  p-2 overflow-hidden bg-black  text-white"><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform bg-white transition-transform duration-700 group-hover:scale-x-100 group-hover:duration-300"></span><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform bg-gray-700 transition-transform duration-500 group-hover:scale-x-100 group-hover:duration-700"></span><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform  transition-transform duration-300 group-hover:scale-x-50 group-hover:duration-500"></span><span className="absolute z-10 text-center text-white opacity-0 duration-100 ease-out group-hover:opacity-100 group-hover:duration-700">Newsletter</span>Subscribe</button>
        </div>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-4 items-start my-10'>
      <div className="flex flex-col md:items-start items-center justify-center">
        <h1 className="text-2xl font-bold">SAASEco</h1>
        <p className="md:text-left text-center my-5">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <p>saasecommercerce@icthub.com</p>
        <p>+8801874715232</p>
      </div>
      <div className="flex lg:gap-4 md:gap-5 flex-col md:items-start items-center gap-5">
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
      <div className="flex lg:gap-4 md:gap-5 flex-col md:items-start items-center gap-5">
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
      <div className="flex flex-col md:items-start items-center justify-center">
        <h1 className="text-2xl font-bold">SAASEco</h1>
        <p className="md:text-left text-center my-5">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <p>saasecommercerce@icthub.com</p>
        <p>+8801874715232</p>
      </div>
      </div>
      <hr />
      {/* Copyright */}
      <div className=" mt-8 flex lg:flex-row flex-col-reverse items-center justify-between text-sm  border-gray-700 gap-5 ">
        <div>© {new Date().getFullYear()} Your Brand. All Rights Reserved.</div>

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

export default Footer5;
