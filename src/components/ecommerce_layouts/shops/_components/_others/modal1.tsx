'use client'
import { Rating } from '@smastrom/react-rating'
import { Eye, Minus, Plus, Loader2, Share2, Heart } from 'lucide-react';
import '@smastrom/react-rating/style.css'
import React, { useRef, useState } from 'react'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog"
// import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ImageSlider } from '@/components/ecommerce_layouts/shops/_components/_others/slider';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/features/cart/cartSlice';
import { toast } from "sonner"
import { addToWishBucket } from '@/redux/features/wishList/wishListSlice';



type ProductImage = {
  id: number;
  image: string;
};

type Variation = {
  id: number;
  title: string;
  price: number;
  sku: string;
};

type ProductProps = {
  item: {
    id: number;
    title: string;
    selling_price: number;
    images: ProductImage[];
    variations: Variation[];
    vat?: number;
    discount?: number;
    has_variation?: boolean;
    is_vat_included:boolean;
  }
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
  is_vat_included:boolean;
};

function Modal1({ item }: ProductProps) {
   const [count, setCount] = useState(1)
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [open, setOpen] = React.useState(false);
   const [disabled, setDisabled] = useState(false)
   const dispatch = useDispatch()
  let cartItemSend = React.useRef<CartItem>({
     id: item?.variations[0]?.id,
     name: item?.variations[0]?.title,
     price: item?.variations[0]?.price,
     variation: item?.variations[0]?.sku,
     quantity: 1,
     vat: item?.vat ?? 0,
     is_vat_included:item?.is_vat_included,
     discount: item?.discount ?? 0,
     image: item?.images[0] ? item?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
   })
   React.useEffect(() => {
     cartItemSend.current = {
       id: item?.variations[0]?.id,
       name: item?.variations[0]?.title,
       price: item?.variations[0]?.price,
       variation: item?.variations[0]?.sku,
       quantity: 1,
       vat: item?.vat ?? 0,
       is_vat_included: item?.is_vat_included,
       discount: item?.discount ?? 0,
       image: item?.images[0] ? item?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
     }
   }, [item])
   return (
      <div>
         <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
               <Eye />
            </DialogTrigger>
            <DialogContent className="lg:max-w-[1024px] md:max-w-[800px] max-w-[300px]  ">
               <DialogHeader>
                  <DialogTitle>Edit profile</DialogTitle>
                  <DialogDescription>
                     Make changes to your profile here. Click save when you're done.
                  </DialogDescription>
               </DialogHeader>
               <div className='w-full flex lg:flex-row flex-col items-start justify-between'>
                  <div className='flex-1'>
                     {/* <ImageSlider item={{ ...item, image: item.image || '' }} /> */}
                     {/* <Image height={450} width={350} src={item?.image} alt='image1' /> */}
                  </div>
                  <div className='flex-1'>
                     <h1 className='text-2xl mb-3'>{item?.title}</h1>
                     <p className='mb-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. </p>
                     <Rating className='mb-1'
                        style={{ maxWidth: 80 }}
                        value={4}
                        readOnly
                     />
                     <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
                     <p className='mb-5 text-3xl'>{item?.selling_price} $</p>
                     <div className='flex gap-5 mb-5'>
                        <div className='flex items-center gap-5 border rounded-md'>
                           <Button variant="ghost" size="icon" onClick={() => {
                              if (count === 1) return setCount(1)
                              else return setCount(count - 1)
                           }}>
                              <Minus />
                           </Button>
                           <span>{count}</span>
                           <Button variant="ghost" size="icon" onClick={() => {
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
                                 toast("New In to Cart", {description: `${item.title} Added to the Cart`,})
                                 return  setOpen(false);
                              }, 2000); // 2 seconds for demo, adjust as needed
                           }}
                        >
                           {content}
                        </Button>
                     </div>
                     <p className='mb-1 text-xs text-gray-400'>SKU:</p>
                     <p className='mb-1 text-xs text-gray-400'>Category:</p>
                     <p className='mb-5 text-xs text-gray-400'>Tag:</p>
                     <Button className='rounded-full p-5 mr-3'><Share2 className='text-2xl' /></Button>
                     <Button className='rounded-full p-5'> <Heart  onClick={()=> 
                              { dispatch(addToWishBucket(cartItemSend.current))
                               return toast("New In to WishList", {description: `${item.title} Added to the Wish Bucket`,})}
                               
                               }/></Button>

                  </div>

               </div>

               <DialogFooter>

               </DialogFooter>
            </DialogContent>
         </Dialog>
      </div >
   )
}

export default Modal1