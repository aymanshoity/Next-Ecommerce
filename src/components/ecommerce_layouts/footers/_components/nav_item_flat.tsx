import React from 'react'
type FooterProps = {
   footerData: {
     type: string;
     [key: string]: any;
   }[];
 };


function NavItemFlat({ footerData }: FooterProps) {
  return (
   <div className="h-full">
   {footerData.map((section, index) => (
     <div key={index}>
       {section.type === 'pageRoutes' && (
         <ul className="flex md:flex-row flex-wrap lg:gap-4 md:gap-5 justify-center items-center gap-5">
           {section.routes.map((route: any, idx: number) => (
             <li key={idx}>
               <a href={route.url}>{route.name}</a>
             </li>
           ))}
         </ul>
       )}
     </div>

   )
   )}
 </div>
  )
}

export default NavItemFlat