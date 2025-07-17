import React from 'react'
import Subscription2 from './subscription2';
import Socials from './socials';
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};


function NavItemsSubscription({ footerData }: FooterProps) {
  return (
    <div className='container-ecommerce grid grid-cols-1  gap-8 lg:grid-cols-2 xl:grid-cols-3 px-10 items-start my-14'>
      <Subscription2/>
      
      <div className="w-full lg:text-md text-sm mx-auto ">
        {footerData.map((section, index) => (
          <div key={index}>
            {section.type === 'pageRoutes' && (
              <ul className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-3  mx-auto">
                {section.routes.map((route: any, idx: number) => (
                  <li className='flex flex-col   items-center justify-center md:items-start mb-2' key={idx}>
                    <a className='md:text-left text-center' href={route.url}>{route.name}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

        )
        )}
      </div>

      <div className=" w-full flex xl:flex-col md:flex-row flex-col gap-2 xl:col-span-1 md:col-span-full xl:items-start md:items-end md:justify-between  items-center justify-center">
        <div>
        {footerData.map((section, index) => (
          <div className="" key={index}>
            {section.type === 'companyInfo' && (
              <div className='flex flex-col md:items-start items-center gap-2 '>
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
     
    </div>
  )
}

export default NavItemsSubscription;