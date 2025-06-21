import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { addToCart } from '@/redux/features/cart/cartSlice'
import { addToWishBucket } from '@/redux/features/wishList/wishListSlice'
import { useCartStore } from '@/store/cart_store'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useDispatch } from 'react-redux'
import { toast } from "sonner"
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
function Basic({ item }: ProductProps) {
 const dispatch=useDispatch()
  const cartItemSend = {
  id: item?.title,
  name: item?.title,
  price: item?.selling_price,
  quantity: 1,
  vat: 0,
  discount: 0,
  image:item?.images[0]?.image,
}

  return (
     
<div className='p-2 details bg-white'>
      <span className=''>
        <p className='my-2 text-xl font-semibold'>{item?.title}</p>
        <p className=''>{item?.selling_price} $</p>
      </span>
      <Link href={`/shop/${item.id}`}>
      <span onClick={() => {
              dispatch(addToCart(cartItemSend))
              return toast("New In to Cart", {description: `${item.title} Added to the Cart`,})
            }
            }  className='flex justify-between cart'><span>Add to Cart</span><span>
        <span className='flex gap-5'><Heart onClick={()=> 
                 { dispatch(addToWishBucket(cartItemSend))
                  return toast("New In to WishList", {description: `${item.title} Added to the Wish Bucket`,})}
                  
                  } /> <Modal1 item={item} /></span>
      </span></span></Link>
    </div>
     
    
  )
}

export default Basic