import React from 'react'
import { FooterProps } from './types'


function NavItemFlat({ footerData }: FooterProps) {
  return (
   <div className="h-full">
   {footerData?.map((route, index) => (
     <div key={index}>
       <ul className="flex md:flex-row flex-wrap lg:gap-4 md:gap-5 justify-center items-center gap-5">
           
             <li >
               <a href={route?.path}>{route?.name}</a>
             </li>
         
         </ul>
      
     </div>

   )
   )}
 </div>
  )
}

export default NavItemFlat