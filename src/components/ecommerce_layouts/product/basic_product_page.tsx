"use client"

import RelatedProduct from "./components/relatedProducts";
import FloatingCart from "./components/floating_cart";
import ProductDetail4 from "./components/product-details/product_detail4";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { get_single_products, getSingleProduct } from "@/actions/productActions/productActions";
import { useQuery } from "@tanstack/react-query";

export const BasicProductPage = () => {
   const idParam = useParams()
   const id = idParam['product-id'];
   console.log(idParam,id)

     const { data: singleProduct, isLoading  } = useQuery({ 
       queryKey: ['getSingleProduct', { id:Number(id)}], 
       queryFn: get_single_products,
      //  enabled: !isNaN(id),
    });

   return (
      <div className="w-full">

         <ProductDetail4 product={singleProduct}/>

         {/* tab */}
         <div className="w-full my-10  ">
            {/* <ProductTabs /> */}
            <RelatedProduct id={Number(id)}/>

            {/* <FloatingCart product={singleProduct}/> */}
         </div>

      </div>
   )
};
