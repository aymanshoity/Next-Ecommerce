"use client";
import { useQuery } from '@tanstack/react-query';
import { fetchTags } from "@/features/product/tag/actions/tag-actions";
// import { useState } from "react";
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
// import { FormMessage, Message } from "@/components/form-message";
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import TagTable from '@/features/product/tag/componenets/tag-table';


export default function Page() {
  const searchParamss = useSearchParams();
  const page = searchParamss.get('page') ? Number(searchParamss.get('page')) : 1;
  const pageSize = searchParamss.get('pageSize') ? Number(searchParamss.get('pageSize')) : 10;

  const { data: tags, isLoading  } = useQuery({ 
      queryKey: ['tags',{ page: Number(page), pageSize: Number(pageSize) }], 
      queryFn: fetchTags
  });

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Tags", link: "#", type: "current"}
  ]

  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Tags</h1>
          <Link href="/admin/product/tag/create"><Button><Plus /> Add New Tag</Button></Link>
          </div>
          <TagTable data={tags} isLoading={isLoading} 
          />
        </div>
      </>
  )
}
