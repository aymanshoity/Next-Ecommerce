"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
import ProductDetail2 from "./components/product-details/product_detail2";
import ProductTab2 from "./components/product-description/others/productTab2";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { get_single_products, getSingleProduct } from "@/actions/productActions/productActions";
import { useQuery } from "@tanstack/react-query";

export const TilesProductPage = () => {
 const idParam = useParams()
   const id = idParam['product-id'];
   console.log(idParam,id)

     const { data: singleProduct, isLoading  } = useQuery({ 
       queryKey: ['getSingleProduct', { id:Number(id)}], 
       queryFn: get_single_products,
      //  enabled: !isNaN(id),
    });

   return (
      <div className="w-full my-20 ">
         <ProductDetail2 product={singleProduct}/>

         {/* tab */}
         <div className="w-full my-10">
            <ProductTab2 />

         </div>
         <RelatedProduct id={Number(id)}/>

         {/* <FloatingCart product={singleProduct}/> */}
      </div>
   )
};
