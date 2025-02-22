'use client';
import { AppSidebar } from "@/components/admin_layouts/app-sidebar.tsx"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { useQuery } from '@tanstack/react-query';
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { fetchProductAttributes } from "@/features/product/attribute/actions/product-attribute-actions";
import { Suspense } from "react";

export default function Page() {

  const useProductAttributes = () => {
    return useQuery({ queryKey: ['productAttributes'], queryFn: fetchProductAttributes });
  };

  const { data, error, isLoading } = useProductAttributes();


  // if (isLoading) return <p>Loading...</p>;
  // if (error) return <p>Error loading product attributes</p>;
  // console.log(data)
  return (
    <>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Product
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Attribute
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
          <Suspense>
          <ul>
            {data?.data.map((attribute: any) => (
              <li key={attribute.id}>{attribute.title}</li>
            ))}
          </ul>
          </Suspense>
          </div>
        </div>
      </>
  )
}
