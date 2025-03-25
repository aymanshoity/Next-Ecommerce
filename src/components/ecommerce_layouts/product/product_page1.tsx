"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductDetail1 from "./components/product-details/product_detail1";

export const ProductPage1 = () => {


   return (
      <div className="w-full my-20 px-10  ">
         <ProductDetail1 />

         <RelatedProduct />

      </div>
   )
};
