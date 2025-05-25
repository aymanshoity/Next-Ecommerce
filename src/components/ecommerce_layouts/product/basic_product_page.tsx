"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
// import ProductDetail3 from "./components/product-details/product_detail3";
import ProductDetail4 from "./components/product-details/product_detail4";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";

export const BasicProductPage = () => {
    const [product,setProduct]=useState<any | null>(null)
   const idParam = useParams()
   const id = Array.isArray(idParam) ? Number(idParam[0]) : Number(idParam);

   useEffect(() => {
      if (!id) return;
      getSingleProduct({ id: id })
         .then(result => {
            // console.log(result)
            if (result !== undefined || result !== null) {
               setProduct(result)
            }

         })
   }, [id])

   return (
      <div className="w-full  ">

         <ProductDetail4 product={product}/>

         {/* tab */}
         <div className="w-full my-10 px-10 ">
            {/* <ProductTabs /> */}
            <RelatedProduct id={id}/>

            <FloatingCart product={product}/>
         </div>

      </div>
   )
};
