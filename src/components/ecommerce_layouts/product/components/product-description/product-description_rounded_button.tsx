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

   const [count, setCount] = useState(1)
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const [hovered, setHovered] = useState(false)
   const dispatch = useDispatch()
   let cartItemSend = React.useRef({
      id: product?.title,
      name: product?.title,
      price: product?.selling_price,
      quantity: 1,
      vat: 0,
      discount: 0
   })
   React.useEffect(() => {
      cartItemSend.current = {
         id: product?.title,
         name: product?.title,
         price: product?.selling_price,
         quantity: 1,
         vat: 0,
         discount: 0
      }
   }, [product])


   return (
      <div className=''>
         <div className="mb-8">
            <h1 className='text-2xl mb-3'>{product?.title}</h1>
            <p className='mb-2 text-sm'>{product?.description}</p>
            {/* <Rating className='mb-1'
               style={{ maxWidth: 80 }}
               value={4}
               readOnly
            /> */}
            {/* <p className='mb-5 text-xs text-gray-400'>4 Reviews</p> */}
            
         </div>
         <p className='mt-5 mb-8 text-3xl'>{selectedVariation != null ? selectedVariation.selling_price : product?.selling_price} BDT</p>
         {/* selection  */}
         <div className="mb-8">
            <ColoredSquaredButtonSelectAttribute 
            product={product} 
            allAttributes={allAttributes}
            selectedVariation={selectedVariation} 
            setSelectedVariation={setSelectedVariation} 
            selectedAttributes={selectedAttributes} 
            setSelectedAttributes={setSelectedAttributes} />
         </div>
         <div className='flex  w-full gap-5 mb-8'>
            <div className='flex items-center gap-5 border p-2'>
               <Button variant="ghost" onClick={() => {
                  if (count === 1) return setCount(1)
                  else return setCount(count - 1)
               }}>
                  <Minus />
               </Button>
               <span>{count}</span>
               <Button variant="ghost" onClick={() => {
                  return setCount(count + 1)
               }}>
                  <Plus />
               </Button>
            </div>
            <Button 
               className="p-8 px-24 rounded-none"
               disabled={!selectedVariation && !disabled}
               onClick={() => {
                  setDisabled(true);
                  setContent(
                     <>
                        <Loader2 className="animate-spin mr-2" />
                        Please Wait
                     </>
                  );
                  cartItemSend.current.quantity = count;
                  setTimeout(() => {
                     dispatch(addToCart(cartItemSend.current));
                     setContent('Add to Cart');
                     setDisabled(false);
                     toast("New In to Cart", { description: `${product.title} Added to the Cart`, })
                  }, 2000); // 2 seconds for demo, adjust as needed
               }}><span className="">{content}</span></Button>
         </div>
         <p className='mb-1 text-xs '>SKU:</p>
         <p className='mb-1 text-xs '>Category:</p>
         <p className='mb-5 text-xs '>Tag:</p>
             <div className="flex xl:justify-between gap-5 text-sm my-5 items-center ">
                              <span className="flex gap-3 cursor-pointer" onClick={() => {
                                 dispatch(addToWishBucket(cartItemSend.current))
                                 return toast("New In to WishList", { description: `${product.title} Added to the Wish Bucket`, })
                              }
                  
                              }><Heart  className="text-xs " /> <h1 >Add to Wishlist</h1> </span>
                              
                              <span
                                 className="flex gap-3 cursor-pointer "
                                 onMouseEnter={() => setHovered(true)}
                                 onMouseLeave={() => setHovered(false)}>
                                 {hovered ? <span className="flex gap-3 ">
                                    <a href="https://www.facebook.com/sharer/sharer.php?u=https://csqebdapp.vercel.app/" target="_blank">
                                       <Facebook className="text-xs rounded-full p-1 size-7 hover:bg-black hover:text-white" />
                                    </a>
                                    <a href="https://twitter.com/intent/tweet?url=https://yourwebsite.com&text=Check%20this%20out!" target="_blank">
                                       <Twitter className="text-xs rounded-full p-1 size-7 hover:bg-black hover:text-white" />
                                    </a>
                  
                                    <a href="https://www.instagram.com/ayman_shoity/" target="_blank">
                                       <Instagram className="text-xs rounded-full p-1 size-7 hover:bg-black hover:text-white" />
                                    </a>
                  
                  
                                 </span> : <span className="flex gap-3 items-center"><Share2 className="text-xs size-7" /> <h1 >Share</h1></span>}
                              </span></div>
         <div className="flex xl:justify-between gap-5 text-sm items-center my-5">
            <Description/>
            <AdditionalInfo />
            <Reviews />
         </div>

      </div>
   )
}

export default ProductDescription_RoundedButton