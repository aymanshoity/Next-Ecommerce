import Modal1 from '@/components/ecommerce_layouts/shops/_components/_others/modal1'
import { addToCart } from '@/redux/features/cart/cartSlice'
import { addToWishBucket } from '@/redux/features/wishList/wishListSlice'
import { RootState } from '@/redux/store'
import { useCartStore } from '@/store/cart_store'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from "sonner"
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
function Basic({ item }: ProductProps) {
  const wishBucket = useSelector((state: RootState) => state.wishList.wishBucket);
  const shoppingCart = useSelector((state: RootState) => state.cart.cart);
 const dispatch=useDispatch()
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
      is_vat_included:item?.is_vat_included,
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
  return (
     
<div className='p-2 details bg-white'>
      <span className='my-2'>
        <Link href={`/product/${item.id}`}><p className='font-regular'>{item?.title}</p></Link>
        <Link href={`/product/${item.id}`}> <p className='text-sm font-semibold mt-1'>{item?.selling_price} BDT</p></Link>
      </span>
      
      <span className='flex items-center justify-between mt-2 cart '>
              {item?.has_variation ? <Link href={`/product/${item.id}`}>See Details</Link> :
                <span
                  onClick={() => {
                    const isExists = shoppingCart.find((cartItem) => cartItem.id === item.id)
                    console.log(isExists)
                    if (isExists) {
                      return toast("Already added to Cart", { description: `${item.title} Look at the Cart..It is already added`, })
                    }
                    dispatch(addToCart(cartItemSend.current))
                    return toast("New In to Cart", { description: `${item.title} Added to the Cart`, })
                  }
                  } className='cursor-pointer my-2 text-sm font-semibold'
                >ADD TO CART</span>}
              <span>
                <span className='flex gap-4'>
                  {
                    wishBucket.find((wishItem) => wishItem.id === item.id) ? <svg
                      onClick={() => {
                        // dispatch(addToWishBucket(cartItemSend))
                        return toast("Already In to WishList", { description: `${item.title} Prevoiusly Added to the Wish Bucket`, })
                      }}
                      width={30}
                      className="cursor-pointer   stroke-2 fill-red-500 stroke-red-500"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"></path>
                    </svg> : <svg
                      onClick={() => {
                        dispatch(addToWishBucket(wishListItemSend))
                        return toast("New In to WishList", { description: `${item.title} Added to the Wish Bucket`, })
                      }}
                      width={30}
                      className="cursor-pointer   stroke-white stroke-2 hover:fill-red-500 hover:stroke-red-500"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"></path>
                    </svg>}
      
                  {/* <svg
                    onClick={() => {
                      dispatch(addToWishBucket(cartItemSend))
                      return toast("New In to WishList", { description: `${item.title} Added to the Wish Bucket`, })
                    }}
                    width={30}
                    className="cursor-pointer   stroke-white stroke-2 hover:fill-red-500 hover:stroke-red-500"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"></path>
                  </svg> */}
                  {/* <Heart onClick={() => {
                    dispatch(addToWishBucket(cartItemSend))
                    return toast("New In to WishList", { description: `${item.title} Added to the Wish Bucket`, })
                  }
      
                  } /> */}
                  {/* <Modal1 item={item} /> */}
      
                </span>
              </span></span>
    </div>
     
    
  )
}

export default Basic