"use client"

import RelatedProduct from "./components/relatedProducts";
import ProductTabs from "./components/productTabs";
import ProductDetail from "./components/product_detail";

export const ProductPage1 = () => {

 
   return (
      <div className="w-full my-6 px-10 ">
         <ProductDetail/>

         {/* tab */}
         <div className="w-full my-10">
            <ProductTabs/>

         </div>
         <RelatedProduct />


      </div>
   )
};
