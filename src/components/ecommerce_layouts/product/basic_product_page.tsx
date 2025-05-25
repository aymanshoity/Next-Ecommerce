"use client"

import RelatedProduct from "./components/relatedProducts";
import FloatingCart from "./components/floating_cart";
import ProductDetail4 from "./components/product-details/product_detail4";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { get_single_products, getSingleProduct } from "@/actions/productActions/productActions";
import { useQuery } from "@tanstack/react-query";

export const BasicProductPage = () => {
   //  const [product,setProduct]=useState<any | null>(null)
   const idParam = useParams()
   const id = idParam['product-id'];
   console.log(idParam,id)

   // useEffect(() => {
   //    if (!id) return;
   //    getSingleProduct({ id: id })
   //       .then(result => {
   //          // console.log(result)
   //          if (result !== undefined || result !== null) {
   //             setProduct(result)
   //          }

   //       })
   // }, [id])
     const { data: singleProduct, isLoading  } = useQuery({ 
       queryKey: ['getSingleProduct', { id:Number(id)}], 
       queryFn: get_single_products,
      //  enabled: !isNaN(id),
    });

   return (
      <div className="w-full">

         <ProductDetail4 product={singleProduct}/>

         {/* tab */}
         <div className="w-full my-10 px-10 ">
            {/* <ProductTabs /> */}
            <RelatedProduct id={id}/>

            <FloatingCart product={singleProduct}/>
         </div>

      </div>
   )
};
