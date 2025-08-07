"use client"

import * as React from "react"
import { ProductImageSlider3 } from "../image/image-slider3";
// import ProductDescription2 from "../product-description/product-description2";
// import ProductDescription3 from "../product-description/product-description3";
import ProductDescription_RoundedButton from "../product-description/product-description_rounded_button";
import ClassicProductImageSlider from "../image/image-slider-classic";
import { useState } from "react";

import userList from '../../../../../../user.json'
import { ProductTabs, ProductTabsKey } from '@/utils/components/component-list'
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
      variations: any[];
      is_vat_included:boolean;
      short_description:string
      long_description:string
   };
   allAttributes: any; // Replace 'any' with a more specific type if known
}

function ProductDetail1({ product, allAttributes }: ProductProps) {
   const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ProductTabComponent = ProductTabs[layout.product_tab as ProductTabsKey]
   const [selectedAttributes, setSelectedAttributes] = useState({});
   const [selectedVariation, setSelectedVariation] = useState(null);
   return (
      <div className=" w-full">
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-10 w-full">
         {/* <ProductImageSlider3 /> */}
         <div className="space-y-4">
            <ClassicProductImageSlider 
            imageData={product?.images} 
            selectedVariationId={selectedAttributes} />
         </div>
         
         {/* Description */}
         <ProductDescription_RoundedButton 
         product={product} 
         allAttributes={allAttributes} 
         selectedVariation={selectedVariation} 
         setSelectedVariation={setSelectedVariation} 
         selectedAttributes={selectedAttributes} 
         setSelectedAttributes={setSelectedAttributes} />
        
      </div>
      <ProductTabComponent product={product} allAttributes={allAttributes.data}/>
      </div>
   )
}

export default ProductDetail1