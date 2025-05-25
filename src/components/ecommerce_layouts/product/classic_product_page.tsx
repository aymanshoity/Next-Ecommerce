"use client"

import { useParams, usePathname } from "next/navigation";
// import ProductImageSlider1 from "./components/image/image-slider";
import ProductImageSlider2 from "./components/image/image-slider2";
import CartAction_DropdownVertical from "./components/product-description/cart-action_dropdown_vertical";
import Description from "./components/product-description/description";
import ProductDescription_ButtonSelect from "./components/product-description/product-description_button_select";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";





export const ClassicProductPage = () => {
   const [product,setProduct]=useState<any | null>(null)
    const idParam = useParams()
   const id = Array.isArray(idParam) ? Number(idParam[0]) : Number(idParam);
   useEffect(() => {
      getSingleProduct({ id: id })
         .then(result => {
            // console.log(result)
            if (result !== undefined || result !== null) {
               setProduct(result)
            }

         })
   }, [])


   return (
      <div className="my-20 px-10">
         <div className="xl:grid  hidden  xl:grid-cols-3  gap-10 w-full">
            <Description product={product}/>
            <ProductImageSlider2 />
            <CartAction_DropdownVertical product={product}/>

         </div>
         <div className="xl:hidden grid lg:grid-cols-2 grid-cols-1 gap-10 w-full ">
            <ProductImageSlider2 />
            {/* Description */}
            <ProductDescription_ButtonSelect product={product}/>
         </div>
      </div>

   )
};
