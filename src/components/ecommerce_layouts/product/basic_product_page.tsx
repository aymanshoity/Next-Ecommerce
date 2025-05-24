"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
// import ProductDetail3 from "./components/product-details/product_detail3";
import ProductDetail4 from "./components/product-details/product_detail4";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";

export const BasicProductPage = () => {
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
      <div className="w-full  ">

         <ProductDetail4 />

         {/* tab */}
         <div className="w-full my-10 px-10 ">
            {/* <ProductTabs /> */}
            <RelatedProduct id={id}/>

            <FloatingCart />
         </div>

      </div>
   )
};
