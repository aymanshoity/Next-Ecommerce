"use client"

import RelatedProduct from "./components/relatedProducts";
// import ProductTabs from "../../../../productTabs";
// import ProductDetail from "./components/product-details/product_detail";
import FloatingCart from "./components/floating_cart";
import ProductDetail2 from "./components/product-details/product_detail2";
import ProductTab2 from "./components/product-description/others/productTab2";

export const TilesProductPage = () => {


   return (
      <div className="w-full my-20 px-10  ">
         <ProductDetail2 />

         {/* tab */}
         <div className="w-full my-10">
            <ProductTab2 />

         </div>
         <RelatedProduct />

         <FloatingCart />
      </div>
   )
};
