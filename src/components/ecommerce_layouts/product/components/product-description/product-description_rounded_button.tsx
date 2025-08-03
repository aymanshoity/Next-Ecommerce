"use client"
import * as React from "react"
import { Button } from "@/components/ui/button";
import { Rating } from "@smastrom/react-rating";
import { ChevronDown, Facebook, Heart, Instagram, Loader2, Minus, Plus, Share2, Twitter, Youtube } from "lucide-react";
import '@smastrom/react-rating/style.css'
import { useState } from "react";
import AdditionalInfo from "./others/additional-info";
import Reviews from "./others/reviews";
import Description from "./others/description";
import ColoredRoundedButtonSelectAttribute from "./others/colored_rounded_button_selection_attribute";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/features/cart/cartSlice";
import { toast } from "sonner"
import { addToWishBucket } from "@/redux/features/wishList/wishListSlice";
import ColoredSquaredButtonSelectAttribute from "./others/colored_squared_button_selection_attribute";
import TiptapDisplay from "@/components/ui/tiptapdisplay";
import ProductInfo from "./others/ProductInfo/product_info";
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
type CartItem = {
   id: number;
   name: string;
   price: number;
   quantity: number;
   vat: number;
   discount: number;
   variation: string;
   image: string;
   is_vat_included: boolean,
};

interface ProductProps {
   product: {
      id: number;
      title: string;
      slug: string;
      short_description: string;
      long_description: string;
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
      is_vat_included: boolean,
   };
   allAttributes: any; // Replace 'any' with a more specific type if available
   selectedVariation: any; // Replace 'any' with a more specific type if available
   setSelectedVariation: (variation: any) => void; // Adjust type as needed
   selectedAttributes: any; // Replace 'any' with a more specific type if available
   setSelectedAttributes: (attributes: any) => void; // Adjust type as needed
}

function ProductDescription_RoundedButton({
   product,
   allAttributes,
   selectedVariation,
   setSelectedVariation,
   selectedAttributes,
   setSelectedAttributes
}: ProductProps) {

   // 
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const [hovered, setHovered] = useState(false)
   const dispatch = useDispatch()
   const productUrl = `https://nest-ecommerce-production.up.railway.app/product/${product?.id}`;
   const productTitle = product?.title;
   let cartItemSend = React.useRef<CartItem>({
      id: product?.id,
      name: product?.title,
      price: product?.selling_price,
      quantity: 1,
      vat: 0,
      discount: 0,
      is_vat_included: product?.is_vat_included,
      variation: product?.variations[0]?.sku,
      image: product?.images[0] ? product?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
   })
   React.useEffect(() => {
      cartItemSend.current = {
         id: product?.id,
         name: product?.title,
         price: product?.selling_price,
         variation: product?.variations[0]?.sku, // Add default or selected variation here
         quantity: 1,
         vat: 0,
         discount: 0,
         is_vat_included: product?.is_vat_included,
         image: product?.images[0] ? product?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
      }
   }, [product])
   return (
      <div className=''>
         <ProductInfo product={product} allAttributes={allAttributes.data}/>
         
         {/* selection  */}
         <div className="">
            <ColoredSquaredButtonSelectAttribute
               product={product}
               allAttributes={allAttributes}
               selectedVariation={selectedVariation}
               setSelectedVariation={setSelectedVariation}
               selectedAttributes={selectedAttributes}
               setSelectedAttributes={setSelectedAttributes}

            />

         </div>

         {/* <p className='mb-1 text-xs '>SKU:</p>
         <p className='mb-1 text-xs '>Category:</p>
         <p className='mb-5 text-xs '>Tag:</p> */}
         <div className="flex xl:justify-between gap-5 text-sm my-5 items-center ">
            <span className="flex gap-3 cursor-pointer" onClick={() => {
               dispatch(addToWishBucket(cartItemSend.current))
               return toast("New In to WishList", { description: `${product.title} Added to the Wish Bucket`, })
            }

            }><Heart className="text-xs " /> <h1 >Add to Wishlist</h1> </span>

            <span
               className="flex gap-3 cursor-pointer "
               onMouseEnter={() => setHovered(true)}
               onMouseLeave={() => setHovered(false)}>
               {hovered ? <span className="flex gap-3 ">
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${productUrl}`} target="_blank">
                     <Facebook className="text-xs rounded-full p-1 size-7 hover:bg-black hover:text-white" />
                  </a>





               </span> : <span className="flex gap-3 items-center"><Share2 className="text-xs size-7" /> <h1 >Share</h1></span>}
            </span></div>
         <div className="flex flex-col  gap-5 text-sm  my-5">
            <Description />
            <AdditionalInfo />
            <Reviews />
         </div>

      </div>
   )
}

export default ProductDescription_RoundedButton