"use client"

import { useParams, usePathname } from "next/navigation";
// import ProductImageSlider1 from "./components/image/image-slider";
import ProductImageSlider2 from "./components/image/image-slider2";
import CartAction_DropdownVertical from "./components/product-description/cart-action_dropdown_vertical";
import Description from "./components/product-description/description";
import ProductDescription_ButtonSelect from "./components/product-description/product-description_button_select";
import { useEffect, useState } from "react";
import { get_all_attributes, get_single_products, getSingleProduct } from "@/actions/productActions";
import { useQuery } from "@tanstack/react-query";
import ProductInfo from "./components/product-description/others/ProductInfo/product_info";
import ProductDetails5 from "./components/product-details/product_details5";
import ProductDetail1 from "./components/product-details/product_detail1";
import { pushViewItem } from "@/lib/gtm";





export const ClassicProductPage = ({ productLayout }: any) => {
   const idParam = useParams()
   const id = idParam['id'];
   const { data: singleProduct, isLoading } = useQuery({
      queryKey: ['getSingleProduct', { id: Number(id) }],
      queryFn: get_single_products,
      //  enabled: !isNaN(id),
   });


   console.log(singleProduct)
   const pushedProduct = {
      id: singleProduct?.id,
      name: singleProduct?.title,
      price: singleProduct?.selling_price,
      brand: singleProduct?.brand?.title,
      vat: singleProduct?.vat,
      categoryId: singleProduct?.category?.id,
      categoryName: singleProduct?.category?.title,
      discount: singleProduct?.discount,

   }

   useEffect(() => {
      {
         !isLoading && pushViewItem(pushedProduct)
      };
   }, [pushedProduct]);


   const { data: allAttributes, isLoading: isLoadingAttributes } = useQuery({
      queryKey: ['getAllAttributes'],
      queryFn: get_all_attributes,
   });

   // console.log(allAttributes)
   if (isLoadingAttributes || isLoading) return null


   return (
      <div className=" ">
         <div className="   w-full">
            <ProductDetails5 product={singleProduct} allAttributes={allAttributes.data} productLayout={productLayout} />


         </div>
         <div className="xl:hidden grid lg:grid-cols-2 grid-cols-1 gap-10 w-full ">
            <ProductImageSlider2 />
            {/* Description */}
            <ProductDetail1 product={singleProduct} allAttributes={allAttributes.data} productLayout={productLayout} />
         </div>
      </div>

   )
};
