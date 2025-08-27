
import { updateFooter, updateHeader, updateProductPageLayout, updateShopPageLayout } from '@/actions/websiteActions/landingpageActions';
import Link from 'next/link';
import React from 'react'
type MegaMenuProps = {
  components: {
    title: string;
    value: string;
    path: string;
    children: {
      title: string;
      value: string;
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[];
};

function MegaMenu({ components }: MegaMenuProps) {
 

  const handleSubmitJsonData = async (value: string) => {
  const email = 'john.doe@gmail.com'; // You can make this dynamic
  console.log(value)
  try {
    const res = await fetch('/api/component', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, value })
    });

    const data = await res.json();
    // console.log(data);
  } catch (err) {
    console.error('Failed to update JSON:', err);
  }
};
  
const updateComponent=(values:any)=>{
 console.log(values)
 if(values.title.includes('header')){
  return updateHeader({header_layout_id: Number(values?.value)})
 }
 if(values.title.includes('footer')){
  return updateFooter({footer_layout_id: Number(values?.value)})
 }
 if(values.title.includes('product')){
  return updateProductPageLayout( Number(values?.value))
 }
 if(values.title.includes('shop')){
  return updateShopPageLayout( Number(values?.value))
 }

}

  return (
    <div className="z-[100] text-black absolute -left-[5.5%] -right-[5.5%] top-full before:opacity-0 after:opacity-100 transition-opacity  duration-2500 ease-linear hidden  border bg-white p-5 shadow-md group-hover:block">
      <div className='w-full grid grid-cols-4 gap-10'>
        {components.map((component) => (
          <div key={component.title} className="flex flex-row gap-5 items-start justify-center">
            <div className="size-5 bg-red-500"></div>
            <div className="">
              <p className='text-lg underline'>{component.title}</p>
              <ul> {
                component.children.map((child, index) => (

                  <li onClick={()=>updateComponent(child)} className='mb-2' key={index}>
                    <Link
                      href={child.path}
                      className="text-sm text-gray-600 hover:text-gray-800">
                      {child?.title[0].toUpperCase()+child.title.slice(1)}
                    </Link>
                  </li>

                ))}</ul>
              {/* <p>{component.description.slice(1, 20)}</p> */}
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default MegaMenu