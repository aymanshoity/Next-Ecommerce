"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, useRef } from 'react'
import Modal1 from '../../shops/_components/_others/modal1';
import { ChartNoAxesColumnDecreasing, Heart } from 'lucide-react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// import required modules
import { FreeMode, Pagination, Navigation } from 'swiper/modules';
import { get_all_products, getAllProducts } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import Basic from '../../shops/_components/_card_description/basic';
type ItemIdProps = {
   id: number;
};



type ProductImage = {
   id: number;
   product_id: number;
   attribute_variation_id: number;
   image: string;
   key: string;
   is_cover: boolean;
};

type Variation = {
   id: number;
   title: string;
   price: number;
   sku: string;
};

type Product = {
   id: number;
   title: string;
   selling_price: number;
   images: ProductImage[];
   variations: Variation[];
   vat?: number;
   discount?: number;
   has_variation?: boolean;
}


//console.log(products);


function RelatedProduct({ id }: ItemIdProps) {
   const [hover, setHover] = useState<number | null>(null)
   const [restProducts, setRestProducts] = useState<Product[]>([])
   //  console.log(id)

   const { data: products, isLoading } = useQuery({
      queryKey: ['getAllProducts', { page: 1, pageSize: 12, category: '', brand: '', attributeArray: [], min: 0, max: 999999999999999 }],
      queryFn: get_all_products,
   });
   useEffect(() => {
      if (products && Array.isArray(products.data)) {
         const filteredProducts = products?.data?.filter((item: Product) => item.id !== id);
         setRestProducts(filteredProducts);
      }
   }, [products, id])
   console.log(restProducts)
   return (
      <div className='w-full my-20 '>
         <h1 className="text-3xl my-5">Related Products</h1>
         <Swiper
            slidesPerView={4}
            spaceBetween={30}
            breakpoints={{
               320: {
                  slidesPerView: 1,
                  spaceBetween: 30
               },
               640: {
                  slidesPerView: 2,
                  spaceBetween: 30
               },
               1024: {
                  slidesPerView: 4,
                  spaceBetween: 30
               }
            }}
            freeMode={true}
            navigation={true}
            //  pagination={{
            //    clickable: true,
            //  }}
            modules={[FreeMode, Pagination, Navigation]}
            className="mySwiper "
         >
            {
               restProducts.map(item => <SwiperSlide style={{ width: '250' }} className='border ' key={item.id}>

                  <div className=' relative product_card '
                     onMouseEnter={() => setHover(item?.id)}
                     onMouseLeave={() => setHover(null)}
                  >

                     <Image
                        height={350} width={250} style={{ width: '100%' }}
                        loading="lazy" src={item?.images[0]?.image ? item?.images[0]?.image : '/placeholder.png'}
                        alt='image1'
                        className=''
                     />

                     <Basic item={{ ...item, id: item.id }} />

                  </div>
               </SwiperSlide>)

            }



         </Swiper>
      </div>
   );
   // return (
   //    <div className='bg-white my-10 w-full mx-auto border'>
   //       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  items-center justify-center'>
   //          {
   //             products.map(item => {
   //                return <Link href='#' key={item.id} className=' relative product_card hover:shadow-2xl'
   //                onMouseEnter={() => setHover(item.id)}
   //                onMouseLeave={() => setHover(null)}
   //                >

   //                   <Image
   //                    height={350} width={250} 
   //                     loading="lazy" src={ item?.image}
   //                      alt='image1' 
   //                      className='transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
   //                      />


   //                   <div className='p-2 details bg-white'>
   //                      <span className=''>
   //                         <p className='my-2 text-xl font-semibold'>{item?.name}</p>
   //                         <p className=''>{item?.price} $</p>
   //                      </span>
   //                      <span className='flex justify-between cart'><span>Add to Cart</span><span>
   //                         <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
   //                      </span></span>
   //                   </div>
   //                </Link>
   //             })
   //          }
   //       </div>
   //    </div>
   // )
}

export default RelatedProduct