import { Button } from '@/components/ui/button'
import { Loader2, Minus, Plus } from 'lucide-react'
import React, { useState, useRef } from 'react'
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/features/cart/cartSlice";
import { toast } from "sonner"
import { pushAddToCart } from '@/lib/gtm';

function AddToCart({
   product,
   allAttributes,
   selectedVariation,
   setSelectedVariation,
   selectedAttributes,
   setSelectedAttributes,
}: any) {
   const [count, setCount] = useState(1)
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [disabled, setDisabled] = useState(false)
   const dispatch = useDispatch()
    
   console.log(product?.variations[0])
   console.log(selectedVariation)
   let cartItemSend = React.useRef({
      id: selectedVariation?.id,
      name: selectedVariation?.sku,
      price: selectedVariation?.price,
      variation: selectedVariation?.title,
      quantity: count,
      is_vat_included:product?.is_vat_included,
      vat: 0,
      discount: 0,
      image: product?.images[0] ? product?.images[0].image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
   })
   React.useEffect(() => {
      cartItemSend.current = {
         id: selectedVariation?.id,
         name: selectedVariation?.sku,
         price: selectedVariation?.price,
         variation: selectedVariation?.title,
         quantity: count,
         is_vat_included:product?.is_vat_included,
         vat: 0,
         discount: 0,
         image: product?.images[0] ? product?.images[0].image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
      }
   }, [selectedVariation,count])
   // console.log(cartItemSend.current)


   return (
      <div className='flex md:flex-row flex-col  w-full gap-5 '>
         <div className='flex md:w-fit w-full justify-between items-center gap-5 border p-2'>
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
            disabled={
               !selectedVariation ||
               disabled || 
               (selectedVariation?.stocks?.reduce((total: number, stock: any) => total + stock.quantity, 0) === 0)
            }
            onClick={() => {
               setDisabled(true);
               setContent(
                  <span className='flex gap-1 items-center'>
                     <Loader2 className="animate-spin mr-2" />
                     Please Wait
                  </span>
               );
               cartItemSend.current.quantity = count;
               setTimeout(() => {
                  dispatch(addToCart(cartItemSend.current));
                  setContent('Add to Cart');
                  setDisabled(false);
                  pushAddToCart(cartItemSend.current)
                  toast("New In to Cart", { description: `${product.title} Added to the Cart`, })
               }, 2000); // 2 seconds for demo, adjust as needed
            }}><span className="">{content}</span></Button>
      </div>
   )
}

export default AddToCart