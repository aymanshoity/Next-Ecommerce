"use client"
import { useParams } from 'next/navigation';
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
import { useQuery } from '@tanstack/react-query';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { fetchSingleTags } from '@/features/product/tag/actions/tag-actions';
import TagUpdateForm from '@/features/product/tag/componenets/tag-update-form';



export default function Page() {
    const { id } = useParams()
    const { data: tag, isLoading  } = useQuery({ 
          queryKey: ['singleTag',{ id: Number(id) }], 
          queryFn: fetchSingleTags,
    });

    if (isLoading){
        return <></>
    }

    const breadcrumbData: breadcrumbSchemaType[] = [
        {name: "Product", link: "#", type: "parent"},
        {name: "Tag",link: "/admin/product/tag",type: "parent"},
        {name: tag.title, link: "#",type: "current"}
    ]
    return (
        <>
            <CustomBreadcrumb breadcrumb={breadcrumbData}/>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <div className="flex flex-row gap-4 ">
              <h1 className="text-xl font-semibold flex-1 pl-4">Tags - {tag.title}</h1>
              </div>
             
              
            <Tabs defaultValue="Details" className="relative mr-auto w-full border rounded-xl p-1">
                <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Details">Details</TabsTrigger>
                    
                    
                    
                </TabsList>
                
                <TabsContent value="Details" className='p-4 min-h-96'>
                    <TagUpdateForm defaultVal={tag}/>
                </TabsContent>
                
            </Tabs>
            </div>``
          </>
      )
}
