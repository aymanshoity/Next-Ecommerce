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
import { fetchSingleItems } from '@/features/product/item/actions/actions';
import ItemUpdateForm from '@/features/product/item/components/update-form';
import VariationTable from '@/features/product/item/components/variation-table';
import { fetchProductAttributes } from '@/features/product/attribute/actions/product-attribute-actions';



export default function Page() {
    const { id } = useParams()
    const { data: item, isLoading  } = useQuery({ 
          queryKey: ['singleItem',{ id: Number(id) }], 
          queryFn: fetchSingleItems,
    });

    const { data: attributes  } = useQuery({ 
        queryKey: ['productAttributes',{ page: 1, pageSize: 999999 }], 
        queryFn: fetchProductAttributes
    });

    if (isLoading){
        return <></>
    }

    const breadcrumbData: breadcrumbSchemaType[] = [
        {name: "Product", link: "#", type: "parent"},
        {name: "Item",link: "/admin/product/item",type: "parent"},
        {name: item.title, link: "#",type: "current"}
    ]
    return (
        <>
            <CustomBreadcrumb breadcrumb={breadcrumbData}/>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <div className="flex flex-row gap-4 ">
              <h1 className="text-xl font-semibold flex-1 pl-4">Item - {item.title}</h1>
              </div>
             
              
            <Tabs defaultValue="Details" className="relative mr-auto w-full border rounded-xl p-1">
                <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Details">Product Details</TabsTrigger>
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Variations">Variations</TabsTrigger>
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Images">Images</TabsTrigger>
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Stock">Stock</TabsTrigger>
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="History">History</TabsTrigger>
                    
                    
                    
                </TabsList>
                
                <TabsContent value="Details" className='p-4 min-h-96'>
                    <ItemUpdateForm defaultVal={item}/>
                </TabsContent>
                <TabsContent value="Variations" className='p-4 min-h-96'>
                    <VariationTable data={item.variations} isLoading={isLoading} attributes={attributes}/>
                </TabsContent>
                
            </Tabs>
            </div>``
          </>
      )
}
