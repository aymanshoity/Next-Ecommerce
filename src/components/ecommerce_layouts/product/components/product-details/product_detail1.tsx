"use client"

import * as React from "react"
import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
// import ProductDescription3 from "../product-description/product-description3";
import ProductDescription_RoundedButton from "../product-description/product-description_rounded_button";
import ClassicProductImageSlider from "../image/image-slider-classic";
type Category = {
  id: number;
  title: string;
  slug: string;
  description: string;
  parent_id: number | null;
  createdAt?: string;
  updatedAt?: string;
};

interface ImageData {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
  key: string;
  is_cover: boolean;
}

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
      images: ImageData[]; // or a more specific type if images are objects
      purchase_price: number;
      selling_price: number;
      discount: number;
      createdAt: string;
      updatedAt: string;
      variations: any[]; // replace 'any' with a specific type if you know it
   };
}

function ProductDetail1({ product }: ProductProps) {
   return (
      <div className=" grid lg:grid-cols-2 grid-cols-1 gap-10 w-full">
         {/* <ProductImageSlider3 /> */}
         <div className="space-y-4">
            <ClassicProductImageSlider imageData={product?.images} selectedVariationId={null} />
         </div>
         
         {/* Description */}
         <ProductDescription_RoundedButton product={product}/>
      </div>
   )
}

export default ProductDetail1