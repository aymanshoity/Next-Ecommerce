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
// import TagUpdateForm from '@/features/product/tag/componenets/tag-update-form';
import { fetchSingleBrands } from '@/features/product/brand/actions/actions';
import BrandUpdateForm from '@/features/product/brand/componenets/update-form';



export default function Page() {
    const { id } = useParams()
    const { data: brand, isLoading  } = useQuery({ 
          queryKey: ['singleBrand',{ id: Number(id) }], 
          queryFn: fetchSingleBrands,
    });

    if (isLoading){
        return <></>
    }

    const breadcrumbData: breadcrumbSchemaType[] = [
        {name: "Product", link: "#", type: "parent"},
        {name: "Brand",link: "/admin/product/brand",type: "parent"},
        {name: brand.title, link: "#",type: "current"}
    ]
    return (
        <>
            <CustomBreadcrumb breadcrumb={breadcrumbData}/>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <div className="flex flex-row gap-4 ">
              <h1 className="text-xl font-semibold flex-1 pl-4">Brand - {brand.title}</h1>
              </div>
             
              
            <Tabs defaultValue="Details" className="relative mr-auto w-full border rounded-xl p-1">
                <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Details">Details</TabsTrigger>
                    
                    
                    
                </TabsList>
                
                <TabsContent value="Details" className='p-4 min-h-96'>
                    <BrandUpdateForm defaultVal={brand}/>
                </TabsContent>
                
            </Tabs>
            </div>``
          </>
      )
}
