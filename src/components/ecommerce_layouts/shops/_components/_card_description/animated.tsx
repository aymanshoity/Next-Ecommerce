import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { addToCart } from '@/redux/features/cart/cartSlice';
import { useCartStore } from '@/store/cart_store';
import { Heart } from 'lucide-react'
import Link from 'next/link';
// import Link from 'next/link'
import React from 'react'
import { useDispatch } from 'react-redux';

type ProductProps ={
   item :{
       id: number;
   image: string;
   name: string;
   price: number;
   hoveredImage: string;
   }
}
function Animated({ item }: ProductProps) {
  const dispatch=useDispatch()
 const cartItemSend = {
  id: item?.name,
  name: item?.name,
  price: item?.price,
  quantity: 1,
  vat: 0,
  discount: 0
}
  item.hoveredImage = item.hoveredImage || 'default-hovered-image.jpg'; // Provide a default value if missing
  return (
    
      <div className='p-2  details bg-white'>

        <span className=''>
          <p className='my-2  lg:text-lg font-bold'>{item?.name}</p>
          <p className='text-2xl'>{item?.price} $</p>
        </span>
        <Link href={`/shop/${item.id}`}>
        <span onClick={() =>{
          console.log(item)
          console.log(cartItemSend)
           dispatch(addToCart(cartItemSend))
        }} className='flex justify-between cart mt-3'><span>Add to Cart</span><span>
          <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
        </span></span></Link>


      </div>
    


  )
}

export default Animated