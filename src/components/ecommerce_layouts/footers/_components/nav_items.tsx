import React from 'react'
import Subscription2 from './subscription2';
type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};


function NavItems({ footerData }: FooterProps) {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3 px-10 items-start my-14'>
      <div className="flex flex-col md:items-start items-center justify-center">
        {footerData.map((section, index) => (
          <div key={index}>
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
      <div className="w-full mx-auto">
        {footerData.map((section, index) => (
          <div key={index}>
            {section.type === 'pageRoutes' && (
              <ul className="grid grid-cols-2 lg:grid-cols-3 md:justify-between justify-center md:items-start items-center   border mx-auto">
                {section.routes.map((route: any, idx: number) => (
                  <li className='mb-2' key={idx}>
                    <a href={route.url}>{route.name}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

        )
        )}
      </div>
      <Subscription2/>
    </div>
  )
}

export default NavItems