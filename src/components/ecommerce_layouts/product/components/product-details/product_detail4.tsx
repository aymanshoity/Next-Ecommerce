"use client"

import * as React from "react"
// import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
// import ProductDescription3 from "../product-description/product-description3";
import { ProductImageSlider5 } from "../image/image-slider5";
import ProductDescription_SquaredButton from "../product-description/product-description_squared_button";


function ProductDetail4() {

   return (
      <div className="bg-[#f1fff0] grid lg:grid-cols-2 grid-cols-1 gap-10 w-full py-20 px-10 ">
         <ProductImageSlider5 />
         {/* Description */}
         <ProductDescription_SquaredButton />
      </div>
   )
}

export default ProductDetail4