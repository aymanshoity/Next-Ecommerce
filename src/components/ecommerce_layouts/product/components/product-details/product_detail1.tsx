"use client"

import * as React from "react"
import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
// import ProductDescription3 from "../product-description/product-description3";
import ProductDescription_RoundedButton from "../product-description/product-description_rounded_button";


function ProductDetail1() {

   return (
      <div className=" grid lg:grid-cols-2 grid-cols-1 gap-10 w-full">
         <ProductImageSlider3 />
         {/* Description */}
         <ProductDescription_RoundedButton />
      </div>
   )
}

export default ProductDetail1