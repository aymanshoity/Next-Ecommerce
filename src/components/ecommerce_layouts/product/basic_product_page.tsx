"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail4 from "./components/product-details/product_detail4";
import { useParams, usePathname } from "next/navigation";
import { get_all_attributes, get_single_products, getSingleProduct } from "@/actions/productActions";
import { useQuery } from "@tanstack/react-query";

export const BasicProductPage = ({productLayout}:any) => {
    const idParam = useParams()
         const id = idParam['id'];
         const { data: singleProduct, isLoading  } = useQuery({ 
             queryKey: ['getSingleProduct', { id:Number(id)}], 
             queryFn: get_single_products,
            //  enabled: !isNaN(id),
         });
      
      console.log(productLayout)
        
      
         const { data: allAttributes, isLoading: isLoadingAttributes } = useQuery({
             queryKey: ['getAllAttributes'],
             queryFn: get_all_attributes,
         });
      
         // console.log(allAttributes)
         if(isLoadingAttributes || isLoading) return null
      
   

   return (
      <div className="w-full">

         <ProductDetail4 product={singleProduct} allAttributes={allAttributes.data} productLayout={productLayout}/>

         {/* tab */}
         <div className="w-full  ">
            {/* <ProductTabs /> */}
           {productLayout?.related_products_enabled && <RelatedProduct id={Number(id)} />}

          
         </div>

      </div>
   )
};
