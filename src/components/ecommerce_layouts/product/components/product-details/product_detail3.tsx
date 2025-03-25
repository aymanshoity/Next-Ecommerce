"use client"

import * as React from "react"
// import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
import SideProducts from "../product-description/others/side-products";
import { ProductImageSlider4 } from "../image/image-slider4";
import ProductDescription_DropdownHorizontal from "../product-description/product-description_dropdown_horizontal";


function ProductDetail3() {

   return (
      <div className=" flex gap-5  w-full">
        <div className="xl:w-[70%] w-full grid lg:grid-cols-2 grid-cols-1 gap-5">
        <ProductImageSlider4 />
         {/* Description */}
         <ProductDescription_DropdownHorizontal />
        </div>
        <div className="xl:w-[30%] w-full hidden xl:flex flex-col gap-5">
        <SideProducts/>
        </div>
         
      </div>
   )
}

export default ProductDetail3