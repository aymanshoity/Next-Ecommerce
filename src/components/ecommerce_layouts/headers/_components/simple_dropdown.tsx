import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";


type DropdownProps = {
 components: {
    title: string;
    value: string;
    path: string;
    children: {
      title: string;
      value: string;
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[];
};
function SimpleDropdown({components}: DropdownProps) {
  return (

    <div className="text-black absolute w-fit top-full before:opacity-0 after:opacity-100 transition-opacity  duration-2500 ease-linear hidden  border rounded-md bg-white p-5 shadow-md group-hover:block">
      <div className=' overflow-y-hidden '>
        {components.map((component) => (
          <div key={component.title} className="">

            <Link href='#'><p className="hover:underline cursor-pointer">{component.title}</p></Link>
            {/* <ChevronRight className="text-stone-400 text-xs cursor-pointer"/> */}

          </div>
        ))}
      </div>
    </div>


  )
}

export default SimpleDropdown 