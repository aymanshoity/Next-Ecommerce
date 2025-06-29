import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { addToCart } from '@/redux/features/cart/cartSlice';
import { useCartStore } from '@/store/cart_store';
import { Heart } from 'lucide-react'
import Link from 'next/link';
import { toast } from "sonner"
import React from 'react'
import { useDispatch } from 'react-redux';
import { addToWishBucket } from '@/redux/features/wishList/wishListSlice';
type ProductImage = {
  id:number;
  image: string;
};
type ProductProps ={
    item: {
    id: number;
    title: string;
    selling_price: number;
    images:ProductImage[]
  }
}
function Animated({ item }: ProductProps) {
  const dispatch=useDispatch()
const cartItemSend = {
    id: item?.title,
    name: item?.title,
    price: item?.selling_price,
    quantity: 1,
    vat: 0,
    discount: 0,
    image:item?.images[0]?.image}
  // item.hoveredImage = item.hoveredImage || 'default-hovered-image.jpg'; // Provide a default value if missing
  return (
    
      <div className='p-2  details bg-white'>

        <span className=''>
          <p className='my-2  lg:text-lg font-bold'>{item?.title}</p>
          <p className='text-2xl'>{item?.selling_price} $</p>
        </span>
        <Link className='' href={`/shop/${item.id}`}>
        <span onClick={() => {
                dispatch(addToCart(cartItemSend))
                return toast("New In to Cart", {description: `${item.title} Added to the Cart`,})
              }
              } className='flex justify-between cart mt-3'><span>Add to Cart</span><span>
          <span className='flex gap-5'><Heart onClick={()=> 
                   { dispatch(addToWishBucket(cartItemSend))
                    return toast("New In to WishList", {description: `${item.title} Added to the Wish Bucket`,})}
                    
                    } /> <Modal1 item={item} /></span>
        </span></span></Link>


      </div>
    


  )
}

export default Animated