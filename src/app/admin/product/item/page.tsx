"use client";
import { useQuery } from '@tanstack/react-query';
// import { useState } from "react";
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
// import { FormMessage, Message } from "@/components/form-message";
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { fetchItems } from '@/features/product/item/actions/actions';
import ItemTable from '@/features/product/item/components/table';


export default function Page() {
  const searchParamss = useSearchParams();
  const page = searchParamss.get('page') ? Number(searchParamss.get('page')) : 1;
  const pageSize = searchParamss.get('pageSize') ? Number(searchParamss.get('pageSize')) : 10;

  const { data: items, isLoading  } = useQuery({ 
      queryKey: ['items',{ page: Number(page), pageSize: Number(pageSize) }], 
      queryFn: fetchItems
  });

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Item", link: "#", type: "current"}
  ]

  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Items</h1>
          <Link href="/admin/product/item/create"><Button><Plus /> Add New Item</Button></Link>
          </div>
          <ItemTable data={items} isLoading={isLoading} 
          />
        </div>
      </>
  )
}
