import React from 'react'
import Subscription2 from './subscription2';
import Socials from './socials';
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};


function NavItems({ footerData }: FooterProps) {
  return (
    <div className='container-ecommerce grid grid-cols-1  gap-8 lg:grid-cols-4  items-start my-14'>
      <div className="flex-1  w-full flex flex-col  gap-2  lg:items-start  lg:justify-between  items-center justify-center">
        <div>
        {footerData.map((section, index) => (
          <div className="" key={index}>
            {section.type === 'companyInfo' && (
              <div className='flex flex-col lg:items-start items-center gap-2 '>
                <h1 className="text-2xl font-bold">{section.companyName}</h1>
                <p className="md:text-left text-center">{section.address}</p>
                <p>{section.email}</p>
                <p>{section.phone}</p>
              </div>
            )}
          </div>

        )
        )}
        </div>
        <Socials footerData={footerData} />
      </div>
      
      <div className="w-full lg:text-md text-sm mx-auto col-span-1 lg:col-span-3">
        {footerData.map((section, index) => (
          <div key={index}>
            {section.type === 'pageRoutes' && (
              <ul className="grid grid-cols-2 md:grid-cols-3    mx-auto">
                {section.routes.map((route: any, idx: number) => (
                  <li className='flex flex-col   items-center justify-center lg:items-start mb-2' key={idx}>
                    <a className='md:text-left text-center' href={route.url}>{route.name}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

        )
        )}
      </div>

      
     
    </div>
  )
}

export default NavItems