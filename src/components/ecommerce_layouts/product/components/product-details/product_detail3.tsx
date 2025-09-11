"use client"

import * as React from "react"
import SideProducts from "../product-description/others/side-products";
import { ProductImageSlider4 } from "../image/image-slider4";
import ProductDescription_DropdownHorizontal from "../product-description/product-description_dropdown_horizontal";
import ProductDescription_RoundedButton from "../product-description/product-description_rounded_button";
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
   is_vat_included: boolean;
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
      is_vat_included: boolean;
      short_description: string
      long_description: string
   };
   allAttributes: any; // Replace 'any' with a more specific type if known
productLayout:any
}


function ProductDetail3({ product, allAttributes ,productLayout}: ProductProps) {
   console.log(productLayout?.tab_layout.toLocaleLowerCase())
     const product_tab_layout=productLayout?.tab_layout.toLocaleLowerCase()
     const ProductTabComponent = product_tab_layout && ProductTabs[product_tab_layout as ProductTabsKey] ? ProductTabs[product_tab_layout as ProductTabsKey]:()=>
   <div>⚠ Missing product tab Layout ({product_tab_layout})</div>
   const [selectedAttributes, setSelectedAttributes] = React.useState({});
   const [selectedVariation, setSelectedVariation] = React.useState(null);
   return (
      <div className="  w-full">
         <div className=" flex gap-5  w-full">
            <div className="xl:w-[75%] w-full grid lg:grid-cols-2 grid-cols-1 gap-10">
               <ProductImageSlider4 />
               {/* Description */}
               {/* Description */}
               <ProductDescription_RoundedButton
                  product={product}
                  allAttributes={allAttributes}
                  selectedVariation={selectedVariation}
                  setSelectedVariation={setSelectedVariation}
                  selectedAttributes={selectedAttributes}
                  setSelectedAttributes={setSelectedAttributes} />
            </div>
            <div className="xl:w-[25%] w-full hidden xl:flex flex-col gap-5">
               <SideProducts product={product}  id={product?.id} />
            </div>
         </div>
         <ProductTabComponent product={product} allAttributes={allAttributes.data}/>

      </div>
   )
}

export default ProductDetail3