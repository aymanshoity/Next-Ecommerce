import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";


type DropdownProps = {
 components: {
    id: number;
    name: string;
    url: string;
    type: string;
    is_mega_menu?: boolean;
    children?: {
      id: number;
      name: string;
      url: string;
      type: string;
      is_mega_menu?: boolean;
      children?: any[]
    }[];
  }[];
};
function SimpleDropdown({components}: DropdownProps) {
  return (

    <div className="text-black absolute w-fit top-full before:opacity-0 after:opacity-100 transition-opacity  duration-2500 ease-linear hidden  border rounded-md bg-white p-5 shadow-md group-hover:block">
      <div className=' overflow-y-hidden '>
        {components.map((component) => (
          <div key={component?.id} className="">

            <Link href='#'><p className="hover:underline cursor-pointer">{component?.name}</p></Link>
            {/* <ChevronRight className="text-stone-400 text-xs cursor-pointer"/> */}

          </div>
        ))}
      </div>
    </div>


  )
}

export default SimpleDropdown 