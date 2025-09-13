import React from 'react'
import Subscription2 from './subscription2';
import Socials from './socials';
import { FooterProps } from './types';
import Link from 'next/link';

interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const NavItems:React.FC<FooterDataProps> = ({ footerData }) =>{
  console.log(footerData)
  return (
    <div className='container-ecommerce grid grid-cols-1  gap-8 lg:grid-cols-4  items-start my-14'>
      <div className="flex-1  w-full flex flex-col  gap-2  lg:items-start  lg:justify-between  items-center justify-center">
        <div>
       
          <div className="">
           
              <div className='flex flex-col lg:items-start items-center gap-2 '>
                <h1 className="text-2xl font-bold">{footerData?.description}</h1>
                <Link  href={footerData?.map}><p className="md:text-left text-center">{footerData.address}</p></Link>
                <p>{footerData?.email}</p>
                <p>{footerData?.contact}</p>
              </div>
            
          </div>

        </div>
        <Socials footerData={footerData} />
      </div>
      
      <div className="w-full lg:text-md text-sm mx-auto col-span-1 lg:col-span-3">
        
              <ul className="grid grid-cols-2 md:grid-cols-3    mx-auto">
                {footerData?.footer_menu?.menu_items?.map((route: any, idx: number) => (
                  <li className='flex flex-col   items-center justify-center lg:items-start mb-2' key={idx}>
                    <a className='md:text-left text-center' href={route?.path}>{route?.title}</a>
                  </li>
                ))}
              </ul>         
      </div>
    </div>
  )
}

export default NavItems