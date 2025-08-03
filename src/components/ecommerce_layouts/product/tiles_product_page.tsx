"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail3 from "./components/product-details/product_detail3";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { get_all_attributes, get_single_products, getSingleProduct } from "@/actions/productActions/productActions";
import { useQuery } from "@tanstack/react-query";
import ProductDetail2 from "./components/product-details/product_detail2";

export const TilesProductPage = () => {
   const idParam = useParams()
   const id = idParam['id'];
   const { data: singleProduct, isLoading } = useQuery({
      queryKey: ['getSingleProduct', { id: Number(id) }],
      queryFn: get_single_products,
      //  enabled: !isNaN(id),
   });
   const { data: allAttributes, isLoading: isLoadingAttributes } = useQuery({
      queryKey: ['getAllAttributes'],
      queryFn: get_all_attributes,
   });

   // console.log(allAttributes)
   if (isLoadingAttributes || isLoading) return null


   return (
      <div className="w-full  ">
         <ProductDetail2 product={singleProduct} allAttributes={allAttributes.data} />

         <RelatedProduct id={Number(id)} />


      </div>
   )
};
