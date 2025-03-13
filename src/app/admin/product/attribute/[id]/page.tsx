"use client"
import { useParams } from 'next/navigation';
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
import { useQuery } from '@tanstack/react-query';
import { fetchSingleProductAttributes } from "@/features/product/attribute/actions/product-attribute-actions";
import AttributeUpdateForm from '@/features/product/attribute/components/attribute-update-form';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { AttributeVariationType } from "@/features/product/attribute-variation/types/attribute-variation-types";
import CreateNewAttributeVariation from '@/features/product/attribute-variation/components/create-attribute-variation';
import UpdateAttributeVariation from '@/features/product/attribute-variation/components/update-attribute-variation';
import DeleteAttributeVariation from '@/features/product/attribute-variation/components/delete-attribute-variation';



export default function AttributeDeteails() {
    const { id } = useParams()
    const { data: attribute, isLoading  } = useQuery({ 
          queryKey: ['singleProductAttribute',{ id: Number(id) }], 
          queryFn: fetchSingleProductAttributes,
    });

    if (isLoading){
        return <></>
    }

    const breadcrumbData: breadcrumbSchemaType[] = [
        {name: "Product", link: "#", type: "parent"},
        {name: "Attribute",link: "/admin/product/attribute",type: "parent"},
        {name: attribute.title,link: "/admin/product/attribute",type: "current"}
    ]
    return (
        <>
            <CustomBreadcrumb breadcrumb={breadcrumbData}/>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              <div className="flex flex-row gap-4 ">
              <h1 className="text-xl font-semibold flex-1 pl-4">Attributes - {attribute.title}</h1>
              </div>
             
              
            <Tabs defaultValue="Details" className="relative mr-auto w-full border rounded-xl p-1">
                <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Details">Details</TabsTrigger>
                    <TabsTrigger className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none " value="Variations">Variations</TabsTrigger>
                    
                    
                </TabsList>
                
                <TabsContent value="Details" className='p-4 min-h-96'>
                    <AttributeUpdateForm defaultVal={attribute}/>
                </TabsContent>
                <TabsContent value="Variations" className='p-4 min-h-96'>
                    <CreateNewAttributeVariation attribute={attribute}/>
                    <div className='grid grid-cols-1 md:grid-cols-6 gap-2'>
                        {attribute.attribute_variations.map((variation: AttributeVariationType, index: number) => {
                            return <Card  key={index}>
                            <CardHeader className='p-4'>
                                <CardTitle className='flex w-full'>
                                    <UpdateAttributeVariation attributeVariation={variation}/> 
                                    <DeleteAttributeVariation attributeVariation={variation}/>
                                </CardTitle>
                                <CardDescription>{variation.description}</CardDescription>
                            </CardHeader>
                        </Card>
                        })}
                    </div>
                    
                </TabsContent>
            </Tabs>
            </div>``
          </>
      )
}
