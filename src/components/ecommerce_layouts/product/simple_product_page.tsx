"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail1 from "./components/product-details/product_detail1";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { get_single_products, get_all_attributes } from "@/actions/productActions";
import { useQuery } from "@tanstack/react-query";

export const SimpleProductPage = ({productLayout}:any) => {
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
      <div className="w-full ">
         <ProductDetail1 product={singleProduct} allAttributes={allAttributes.data} productLayout={productLayout}/>

         {productLayout?.related_products_enabled && <RelatedProduct id={Number(id)} />}
        
      </div>
   )
};
