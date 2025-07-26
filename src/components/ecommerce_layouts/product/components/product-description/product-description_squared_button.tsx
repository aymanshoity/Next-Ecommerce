"use client"
import * as React from "react"
import { Button } from "@/components/ui/button";
import { Rating } from "@smastrom/react-rating";
import { ChevronDown, Facebook, Loader2, Heart, Instagram, Minus, Plus, Share2, Twitter, Youtube } from "lucide-react";
import '@smastrom/react-rating/style.css'
import { useState, useEffect } from "react";
import AdditionalInfo from "./others/additional-info";
import Reviews from "./others/reviews";
import Description from "./others/description";
import ColoredSquaredButtonSelectAttribute from "./others/colored_squared_button_selection_attribute";
import { useDispatch } from "react-redux";
import { addToCart } from '@/redux/features/cart/cartSlice';
import { toast } from "sonner"
import { addToWishBucket } from '@/redux/features/wishList/wishListSlice';
import TiptapDisplay from "@/components/ui/tiptapdisplay";
type Category = {
   id: number;
   title: string;
   slug: string;
   description: string;
   parent_id: number | null;
   createdAt?: string;
   updatedAt?: string;
};

type CartItem = {
   id: number;
   name: string;
   price: number;
   quantity: number;
   vat: number;
   discount: number;
   variation: string;
   image: string;
   is_vat_included:boolean,
};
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
      images: any[]; // or a more specific type if images are objects
      purchase_price: number;
      selling_price: number;
      discount: number;
      createdAt: string;
      updatedAt: string;
      variations: any[]; // replace 'any' with a specific type if you know it
      is_vat_included:boolean,
   };
}

function ProductDescription_SquaredButton({ product }: ProductProps) {
   // console.log(product)
   const [count, setCount] = useState(1)
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const [hovered, setHovered] = useState(false)
   const dispatch = useDispatch()
    let cartItemSend = React.useRef<CartItem>({
               id: product?.id,
               name: product?.title,
               price: product?.selling_price,
               quantity: 1,
               vat: 0,
               discount: 0,
               is_vat_included:product?.is_vat_included,
               variation:product?.variations[0]?.sku,
               image: product?.images[0] ? product?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
            })
            React.useEffect(() => {
               cartItemSend.current = {
                  id: product?.id,
                  name: product?.title,
                  price: product?.selling_price,
                  variation:product?.variations[0]?.sku, // Add default or selected variation here
                  quantity: 1,
                  vat: 0,
                  discount: 0,
                  is_vat_included:product?.is_vat_included,
                  image: product?.images[0] ? product?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
               }
            }, [product])
   // console.log(cartItemSend.current)
   return (
      <div className=''>
         <h1 className='text-4xl mb-3'>{product?.title}</h1>
         {/* <p className='mb-2'>{product?.description}</p> */}
         <TiptapDisplay 
                content={product?.description}
                className="text-muted-foreground"
              />
         <Rating className='mb-1'
            style={{ maxWidth: 80 }}
            value={4}
            readOnly
         />
         <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
         <p className='mb-5 text-4xl'>{product?.selling_price} $</p>



         {/* selection  */}
         {product?.variations?.length >= 1 && <div className="my-10">
            <ColoredSquaredButtonSelectAttribute />
         </div>}

         <div className='flex  w-full gap-5 mb-5'>
            <div className='flex items-center gap-5 border rounded-md'>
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
               disabled={disabled}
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
               }}>{content}</Button>
         </div>
         <p className='mb-1 text-xs '>SKU:</p>
         <p className='mb-1 text-xs '>Category:  {product?.category?.title}</p>
         <p className='mb-1 text-xs '>Tag:</p>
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
                  
                  
                                 </span> : <span className="flex gap-3 items-center"><Share2 className="text-xs size-7" /> <h1>Share</h1></span>}
                              </span></div>
         <div className="flex xl:justify-between gap-5 text-sm items-center my-5">
            <Description />
            <AdditionalInfo />
            <Reviews />
         </div>

      </div>
   )
}

export default ProductDescription_SquaredButton