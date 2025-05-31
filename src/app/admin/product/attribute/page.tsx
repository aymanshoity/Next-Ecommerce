"use client";
import { useQuery } from '@tanstack/react-query';
import { fetchProductAttributes } from "@/features/product/attribute/actions/product-attribute-actions";
// import { useState } from "react";
import AttributeTable from "@/features/product/attribute/components/attribute-table";
import CreateNewAttribute from "@/features/product/attribute/components/create-attribute";
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
// import { FormMessage, Message } from "@/components/form-message";
import { useSearchParams } from 'next/navigation';



export default function Page() {
  // const [searchParams, setSearchParams] = useState({ page: 1, pageSize: 1 });
  const searchParamss = useSearchParams();
  // console.log(searchParamss.get('page'))
  const page = searchParamss.get('page') ? Number(searchParamss.get('page')) : 1;
  const pageSize = searchParamss.get('pageSize') ? Number(searchParamss.get('pageSize')) : 10;

  const { data: attributes, isLoading  } = useQuery({ 
      queryKey: ['productAttributes',{ page: Number(page), pageSize: Number(pageSize) }], 
      queryFn: fetchProductAttributes
  });

  // const onPageChange = (currentPage: number) => {
  //   setSearchParams((prev) => ({ ...prev, page: currentPage }));
  // }

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Attribute",link: "/admin/product/attribute",type: "current"}
  ]
  // console.log(attributes)

  // if (isLoading) return <p>Loading...</p>;
  // if (error) return <p>Error loading product attributes</p>;
  // console.log(data)
  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Attributes</h1>
          <CreateNewAttribute  />
          </div>
          <AttributeTable 
          data={attributes} 
          isLoading={isLoading} 
          // onPageChange={onPageChange}
          />
        </div>
      </>
  )
}
