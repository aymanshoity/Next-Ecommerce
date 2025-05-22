"use client"

import { usePathname } from "next/navigation";
// import ProductImageSlider1 from "./components/image/image-slider";
import ProductImageSlider2 from "./components/image/image-slider2";
import CartAction_DropdownVertical from "./components/product-description/cart-action_dropdown_vertical";
import Description from "./components/product-description/description";
import ProductDescription_ButtonSelect from "./components/product-description/product-description_button_select";
import { useEffect, useState } from "react";
import { getSingleProduct } from "@/actions/productActions/productActions";





export const ClassicProductPage = () => {
   const path = usePathname()
   const [product, setProduct] = useState(null)
   const id_string = path.split('/').pop()
   const id = parseFloat(id_string)
   console.log(id)

   useEffect(() => {
      getSingleProduct({ id: id })
         .then(result => {
            console.log(result)
            if (result !== undefined || result !== null) {
               setProduct(product)
            }

         })
   }, [])


   return (
      <div className="my-20 px-10">
         <div className="xl:grid  hidden  xl:grid-cols-3  gap-10 w-full">
            <Description />
            <ProductImageSlider2 />
            <CartAction_DropdownVertical />

         </div>
         <div className="xl:hidden grid lg:grid-cols-2 grid-cols-1 gap-10 w-full ">
            <ProductImageSlider2 />
            {/* Description */}
            <ProductDescription_ButtonSelect />
         </div>
      </div>

   )
};
