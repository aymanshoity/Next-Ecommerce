"use client"

import { useParams, usePathname } from "next/navigation";
// import ProductImageSlider1 from "./components/image/image-slider";
import ProductImageSlider2 from "./components/image/image-slider2";
import CartAction_DropdownVertical from "./components/product-description/cart-action_dropdown_vertical";
import Description from "./components/product-description/description";
import ProductDescription_ButtonSelect from "./components/product-description/product-description_button_select";
import { useEffect, useState } from "react";
import { get_single_products, getSingleProduct } from "@/actions/productActions/productActions";
import { useQuery } from "@tanstack/react-query";





export const ClassicProductPage = () => {
   const idParam = useParams()
   const id = idParam['product-id'];
   console.log(idParam,id)

     const { data: singleProduct, isLoading  } = useQuery({ 
       queryKey: ['getSingleProduct', { id:Number(id)}], 
       queryFn: get_single_products,
      //  enabled: !isNaN(id),
    });


   return (
      <div className="my-20 px-10">
         <div className="xl:grid  hidden  xl:grid-cols-3  gap-10 w-full">
            <Description product={singleProduct}/>
            <ProductImageSlider2 />
            <CartAction_DropdownVertical product={singleProduct}/>

         </div>
         <div className="xl:hidden grid lg:grid-cols-2 grid-cols-1 gap-10 w-full ">
            <ProductImageSlider2 />
            {/* Description */}
            <ProductDescription_ButtonSelect product={singleProduct}/>
         </div>
      </div>

   )
};
