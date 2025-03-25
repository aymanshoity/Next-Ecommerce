"use client";
import { useQuery } from '@tanstack/react-query';
// import { useState } from "react";
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
// import { FormMessage, Message } from "@/components/form-message";
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import BrandTable from '@/features/product/brand/componenets/table';
import { fetchBrands } from '@/features/product/brand/actions/actions';


export default function Page() {
  const searchParamss = useSearchParams();
  const page = searchParamss.get('page') ? Number(searchParamss.get('page')) : 1;
  const pageSize = searchParamss.get('pageSize') ? Number(searchParamss.get('pageSize')) : 10;

  const { data: brands, isLoading  } = useQuery({ 
      queryKey: ['brands',{ page: Number(page), pageSize: Number(pageSize) }], 
      queryFn: fetchBrands
  });

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Brand", link: "#", type: "current"}
  ]

  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Brands</h1>
          <Link href="/admin/product/brand/create"><Button><Plus /> Add New Brand</Button></Link>
          </div>
          <BrandTable data={brands} isLoading={isLoading} 
          />
        </div>
      </>
  )
}
