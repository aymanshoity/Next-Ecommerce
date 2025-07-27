"use client"

import * as React from "react"
// import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
// import ProductDescription1 from "../product-description/product-description1";
import ImageTiles from "../image/image-tiles";
// import ProductDescription3 from "../product-description/product-description3";
import ProductDescription_SquaredButton from "../product-description/product-description_squared_button";
type Category = {
  id: number;
  title: string;
  slug: string;
  description: string;
  parent_id: number | null;
  createdAt?: string;
  updatedAt?: string;
  is_vat_included:boolean;
};

interface ProductProps {
   product: {
      id: number;
      title: string;
      slug: string;
      description: string;
      brand: string | null;
      brand_id: number | null;
      category: Category;
      category_id: number;
      images: string[]; // or a more specific type if images are objects
      purchase_price: number;
      selling_price: number;
      discount: number;
      createdAt: string;
      updatedAt: string;
      variations: any[]; // replace 'any' with a specific type if you know it
      is_vat_included:boolean;
      short_description:string
      long_description:string
   };
}

function ProductDetail2({ product }: ProductProps) {

   return (
      <div className=" flex xl:flex-row flex-col gap-10 justify-between w-full">
        
        
         <div className="xl:w-[70%]  flex-1">
         <ImageTiles/>
         </div>
         <div className="xl:w-[30%] ">
         <ProductDescription_SquaredButton product={product}/>
         </div>
      
      </div>
   )
}

export default ProductDetail2