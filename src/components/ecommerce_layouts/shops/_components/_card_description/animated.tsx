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
};
function Animated({ item }: ProductProps) {
  const dispatch=useDispatch()
  let cartItemSend = React.useRef<CartItem>({
    id: item?.variations[0]?.id,
    name: item?.variations[0]?.title,
    price: item?.variations[0]?.price,
    variation: item?.variations[0]?.sku,
    quantity: 1,
    vat: item?.vat ?? 0,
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
      discount: item?.discount ?? 0,
      image: item?.images[0] ? item?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
    }
  }, [item])
  const wishListItemSend = {
    id: item?.id,
    name: item?.title,
    price: item?.selling_price,
    quantity: 1,
     vat: item?.vat ?? 0,
    discount: item?.discount ?? 0,
    image: item?.images[0] ? item?.images[0]?.image : 'https://i.ibb.co/YFJ7gB5R/pexels-dhanno-25184994.jpg'
  }
  // item.hoveredImage = item.hoveredImage || 'default-hovered-image.jpg'; // Provide a default value if missing
  return (
    
      <div className='p-2  details bg-white'>

        <span className=''>
          <p className='my-2  lg:text-lg font-bold'>{item?.title}</p>
          <p className='text-2xl'>{item?.selling_price} $</p>
        </span>
        <Link className='' href={`/shop/${item.id}`}>
        <span onClick={() => {
                dispatch(addToCart(cartItemSend.current))
                return toast("New In to Cart", {description: `${item.title} Added to the Cart`,})
              }
              } className='flex justify-between cart mt-3'><span>Add to Cart</span><span>
          <span className='flex gap-5'><Heart onClick={()=> 
                   { dispatch(addToWishBucket(cartItemSend.current))
                    return toast("New In to WishList", {description: `${item.title} Added to the Wish Bucket`,})}
                    
                    } /> <Modal1 item={item} /></span>
        </span></span></Link>


      </div>
    


  )
}

export default Animated