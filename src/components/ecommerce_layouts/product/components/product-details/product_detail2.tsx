"use client"

import * as React from "react"
// import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
// import ProductDescription1 from "../product-description/product-description1";
import ImageTiles from "../image/image-tiles";
// import ProductDescription3 from "../product-description/product-description3";
import ProductDescription_SquaredButton from "../product-description/product-description_squared_button";


function ProductDetail2() {

   return (
      <div className=" flex xl:flex-row flex-col gap-10 justify-between w-full">
        
        
         <div className="xl:w-[70%]  flex-1">
         <ImageTiles/>
         </div>
         <div className="xl:w-[30%] ">
         <ProductDescription_SquaredButton />
         </div>
      
      </div>
   )
}

export default ProductDetail2