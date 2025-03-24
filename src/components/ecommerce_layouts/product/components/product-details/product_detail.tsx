"use client"

import * as React from "react"
import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
import ProductDescription3 from "../product-description/product-description3";


function ProductDetail() {

   return (
      <div className=" grid lg:grid-cols-2 grid-cols-1 gap-10 w-full">
         <ProductImageSlider3 />
         {/* Description */}
         <ProductDescription3 />
      </div>
   )
}

export default ProductDetail