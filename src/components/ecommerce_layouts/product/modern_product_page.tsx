"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
import ProductDetail3 from "./components/product-details/product_detail3";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";

export const ModernProductPage = () => {
    const [product,setProduct]=useState<any | null>(null)
       const idParam = useParams()
   const id = Array.isArray(idParam) ? Number(idParam[0]) : Number(idParam);
      useEffect(() => {
         getSingleProduct({ id: id })
            .then(result => {
               // console.log(result)
               if (result !== undefined || result !== null) {
                  setProduct(result)
               }
   
            })
      }, [])

   return (
      <div className="w-full my-20 px-10  ">
         <ProductDetail3 product={product}/>

         {/* tab */}
         <div className="w-full my-10">
            {/* <ProductTabs /> */}

         </div>
         <RelatedProduct id={id}/>

         <FloatingCart product={product}/>
      </div>
   )
};
