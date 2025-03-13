"use client";

import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
import BrandCreateForm from '@/features/product/brand/componenets/create-form';


export default function Page() {

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Brand",link: "/admin/product/brand",type: "parent"},
    {name: "Create",link: "#",type: "current"}
  ]

  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Create New Brand</h1>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-2'>
          <BrandCreateForm />
          </div>
        </div>
      </>
  )
}
