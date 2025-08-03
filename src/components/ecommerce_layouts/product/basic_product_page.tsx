"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail4 from "./components/product-details/product_detail4";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { get_all_attributes, get_single_products, getSingleProduct } from "@/actions/productActions/productActions";
import { useQuery } from "@tanstack/react-query";

export const BasicProductPage = () => {
    const idParam = useParams()
         const id = idParam['id'];
         const { data: singleProduct, isLoading  } = useQuery({ 
             queryKey: ['getSingleProduct', { id:Number(id)}], 
             queryFn: get_single_products,
            //  enabled: !isNaN(id),
         });
      
      
        
      
         const { data: allAttributes, isLoading: isLoadingAttributes } = useQuery({
             queryKey: ['getAllAttributes'],
             queryFn: get_all_attributes,
         });
      
         // console.log(allAttributes)
         if(isLoadingAttributes || isLoading) return null
      
   

   return (
      <div className="w-full">

         <ProductDetail4 product={singleProduct} allAttributes={allAttributes.data} />

         {/* tab */}
         <div className="w-full  ">
            {/* <ProductTabs /> */}
            <RelatedProduct id={Number(id)}/>

          
         </div>

      </div>
   )
};
