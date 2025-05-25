"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail1 from "./components/product-details/product_detail1";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";

export const SimpleProductPage = () => {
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
         <ProductDetail1 product={product} />

         <RelatedProduct id={id}/>

      </div>
   )
};
