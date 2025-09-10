import React from 'react'
import { FooterProps } from './types'
import Link from 'next/link'


interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const NavItemFlat:React.FC<FooterDataProps> = ({ footerData }) =>{
  return (
   <div className="h-full ">
  
     <div >
       <ul className="flex md:flex-row flex-wrap lg:gap-4 md:gap-5 justify-center items-center gap-5">
           {footerData?.footer_menu?.menu_items?.map((route:any, index:number) => ( 
             <li key={index}>
               <Link href={route?.url}>{route?.name}</Link>
             </li>
            )
   )}
         </ul>
      
     </div>


 </div>
  )
}

export default NavItemFlat 