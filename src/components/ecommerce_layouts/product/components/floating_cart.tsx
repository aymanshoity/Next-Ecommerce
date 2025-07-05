"use client"
import { Button } from '@/components/ui/button'
import { addToCart } from '@/redux/features/cart/cartSlice'
import { Loader2, Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import React, { JSX, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from "sonner"
type Category = {
  id: number;
  title: string;
  slug: string;
  description: string;
  parent_id: number | null;
  createdAt?: string;
  updatedAt?: string;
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
   };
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
};


function FloatingCart({ product }: ProductProps) {
   // console.log(product)
   const [count, setCount] = useState<number>(1)
   const [content, setContent] = useState<React.ReactNode>('Add to Cart')
   const [disabled, setDisabled] = useState<boolean>(false)
   const dispatch = useDispatch()
   let cartItemSend = React.useRef<CartItem>({
      id: product?.id,
      name: product?.title,
      price: product?.selling_price,
      quantity: 1,
      vat: 0,
      discount: 0,
      variation:product?.variations[0]?.sku,
      image: product?.images[0] ? product?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
   })
   useEffect(() => {
      cartItemSend.current = {
         id: product?.id,
         name: product?.title,
         price: product?.selling_price,
         variation:product?.variations[0]?.sku, // Add default or selected variation here
         quantity: 1,
         vat: 0,
         discount: 0,
         image: product?.images[0] ? product?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
      }
   }, [product])
  return (
    <div className='hidden bg-white shadow-2xl border h-20 w-full fixed bottom-0 left-0  z-30 lg:flex  items-center justify-between px-10'>
      <div className='flex items-center gap-5'>
        <Image className='border border-white' src="/product_image/bag.png" width={50} height={60} alt="cart" />
        <div>
          <p className=''>{product?.title}</p>
          <p className=''>{product?.selling_price}</p>
        </div>
      </div>
   
        <div className='flex flex-row items-center  justify-center  gap-5'>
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
          <Button  disabled={disabled}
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

     
    </div>
  )
}

export default FloatingCart