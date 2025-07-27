"use client"

import * as React from "react"
import SideProducts from "../product-description/others/side-products";
import { ProductImageSlider4 } from "../image/image-slider4";
import ProductDescription_DropdownHorizontal from "../product-description/product-description_dropdown_horizontal";
type Category = {
   id: number;
   title: string;
   slug: string;
   description: string;
   parent_id: number | null;
   createdAt?: string;
   updatedAt?: string;
   is_vat_included: boolean;
   short_description: string
   long_description: string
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
      is_vat_included: boolean;
   };
}

function ProductDetail3({ product }: ProductProps) {

   return (
      <div className=" flex gap-5  w-full">
         <div className="xl:w-[70%] w-full grid lg:grid-cols-2 grid-cols-1 gap-5">
            <ProductImageSlider4 />
            {/* Description */}
            <ProductDescription_DropdownHorizontal product={product} />
         </div>
         <div className="xl:w-[30%] w-full hidden xl:flex flex-col gap-5">
            <SideProducts id={product?.id} />
         </div>

      </div>
   )
}

export default ProductDetail3