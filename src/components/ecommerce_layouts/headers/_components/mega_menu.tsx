
import { updateFooter, updateHeader, updateProductPageLayout, updateShopPageLayout } from '@/actions/websiteActions/landingpageActions';
import Link from 'next/link';
import React from 'react'
type MegaMenuProps = {
  components: {
    id: number;
    name: string;
    url: string;
    type: string;
    is_mega_menu: boolean;
    children?: {
      id: number;
      name: string;
      url: string;
      type: string;
      is_mega_menu: boolean;
      children?: any[]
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
 if(values.name.includes('Header')){
  let headerId=values.name.split(' ')[1]
  console.log(headerId)
  if (headerId == "1") headerId = "11"; ;
 console.log(headerId)
  return updateHeader({header_layout_id: Number(headerId)})
 }
 if(values.name.includes('Footer')){
  const footerId=values.name.split(' ')[1]
  console.log(footerId)
  return updateFooter({footer_layout_id: Number(footerId)})
 }
 if(values.name.includes('Product')){
  const productId=values.name.split(' ')[2]
  return updateProductPageLayout( Number(productId))
 }
 if(values?.name?.includes('Shop')){
 
  const shopId=Number(values.name.split(' ')[1])
  console.log(shopId)
  return updateShopPageLayout( Number(shopId)+1)
 }

}

  return (
    <div className="z-[100] text-black absolute -left-[5.5%] -right-[5.5%] top-full before:opacity-0 after:opacity-100 transition-opacity  duration-2500 ease-linear hidden  border bg-white p-5 shadow-md group-hover:block">
      <div className='w-full grid grid-cols-4 gap-10'>
        {components?.map((component) => (
          <div key={component?.name} className="flex flex-row gap-5 items-start justify-center">
            <div className="size-5 bg-red-500"></div>
            <div className="">
              <p className='text-lg underline'>{component?.name}</p>
              <ul> {
                component?.children?.map((child, index) => (

                  <li onClick={()=>updateComponent(child)} className='mb-2' key={index}>
                    <Link
                      href={child?.url}
                      className="text-sm text-gray-600 hover:text-gray-800">
                      {child?.name[0].toUpperCase()+child?.name.slice(1)}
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