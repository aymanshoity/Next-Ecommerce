"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
import ProductDetail3 from "./components/product-details/product_detail3";

export const ModernProductPage = () => {


   return (
      <div className="w-full my-20 px-10  ">
         <ProductDetail3 />

         {/* tab */}
         <div className="w-full my-10">
            {/* <ProductTabs /> */}

         </div>
         <RelatedProduct />

         <FloatingCart />
      </div>
   )
};
