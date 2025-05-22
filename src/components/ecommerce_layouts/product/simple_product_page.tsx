"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail1 from "./components/product-details/product_detail1";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";

export const SimpleProductPage = () => {
const path = usePathname()
   const [product, setProduct] = useState(null)
   const id_string = path.split('/').pop()
   const id = parseFloat(id_string)
   console.log(id)

   useEffect(() => {
      getSingleProduct({ id: id })
         .then(result => {
            console.log(result)
            if (result !== undefined || result !== null) {
               setProduct(product)
            }

         })
   }, [])

   return (
      <div className="w-full my-20 px-10  ">
         <ProductDetail1 />

         <RelatedProduct />

      </div>
   )
};
