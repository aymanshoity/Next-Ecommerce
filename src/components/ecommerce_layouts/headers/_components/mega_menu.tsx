import React from 'react'

type MegaMenuProps = {
   components: {
     title: string;
     path: string;
     children: {
       title: string;
       path: string;
       children: any[]; // or same structure recursively if you want to be strict
     }[];
   }[];
 };

function MegaMenu({components}: MegaMenuProps) {
  return (
   <div className="text-black absolute left-0 top-full before:opacity-0 after:opacity-100 transition-opacity  duration-2500 ease-linear hidden w-full border rounded-md bg-white p-5 shadow-md group-hover:block">
   <div className='w-full grid grid-cols-4 gap-10'>
     {components.map((component) => (
       <div key={component.title} className="flex flex-row gap-5 items-center justify-center">
         <div className="size-20 bg-amber-200"></div>
         <div className="">
           <p>{component.title}</p>
           {/* <p>{component.description.slice(1, 20)}</p> */}
         </div>

       </div>
     ))}
   </div>
 </div>
  )
}

export default MegaMenu