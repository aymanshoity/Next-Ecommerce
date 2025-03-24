"use client"

// import ProductImageSlider1 from "./components/image/image-slider";
import ProductImageSlider2 from "./components/image/image-slider2";
import CartAction from "./components/product-description/cart-action";
import Description from "./components/product-description/description";
import ProductDescription1 from "./components/product-description/product-description1";





export const ProductPage2 = () => {


   return (
      <div className="my-20">
         <div className="xl:grid  hidden  xl:grid-cols-3  gap-10 w-full">
            <Description />
            <ProductImageSlider2 />
            <CartAction />

         </div>
         <div className="xl:hidden grid lg:grid-cols-2 grid-cols-1 gap-10 w-full">
            <ProductImageSlider2 />
            {/* Description */}
            <ProductDescription1 />
         </div>
      </div>

   )
};
