"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
// import ProductDetail3 from "./components/product-details/product_detail3";
import ProductDetail4 from "./components/product-details/product_detail4";

export const BasicProductPage = () => {


   return (
      <div className="w-full  ">

         <ProductDetail4 />

         {/* tab */}
         <div className="w-full my-10 px-10 ">
            {/* <ProductTabs /> */}
            <RelatedProduct />

            <FloatingCart />
         </div>

      </div>
   )
};
