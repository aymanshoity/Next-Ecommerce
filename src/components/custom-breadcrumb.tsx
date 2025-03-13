"use client";
import React from "react";
import { z } from "zod";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"


export const breadcrumbSchema = z.object({
    name: z.string(),
    link: z.string(),
    type: z.string(),
})

export type breadcrumbSchemaType = z.infer<typeof breadcrumbSchema>;


interface CustomBreadcrumbProps {
    breadcrumb: breadcrumbSchemaType[];
}

const CustomBreadcrumb: React.FC<CustomBreadcrumbProps> = ({ breadcrumb }) => {
    return <>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
              {breadcrumb.map((item: breadcrumbSchemaType, index: number) => {
                if (item.type == "current"){
                    return <BreadcrumbItem key={index}>
                            <BreadcrumbPage>
                                {item.name}
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                }else{
                    return <React.Fragment key={index}>
                            <BreadcrumbItem  className="hidden md:block" >
                                <BreadcrumbLink href={item.link}>
                                    {item.name}
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden md:block" />
                    </ React.Fragment> 
                }
                
              })}
              </BreadcrumbList>
            </Breadcrumb>
            </div>
        </header>
      </>
  };
export default CustomBreadcrumb;