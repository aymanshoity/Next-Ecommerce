import React from 'react'
import { FooterProps } from './types'
import Link from 'next/link'


function NavItemFlat({ footerData }: FooterProps) {
  return (
   <div className="h-full ">
  
     <div >
       <ul className="flex md:flex-row flex-wrap lg:gap-4 md:gap-5 justify-center items-center gap-5">
           {footerData?.map((route, index) => ( 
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