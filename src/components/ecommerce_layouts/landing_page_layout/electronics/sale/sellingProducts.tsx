"use client"
import { get_all_products } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image'
import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { FreeMode, Pagination, Navigation } from 'swiper/modules';
import Basic from '@/components/ecommerce_layouts/shops/_components/_card_description/basic';
type Props = {}

function SellingProducts({ }: Props) {
   const [hover, setHover] = useState<number | null>(null)
   const { data: homeproducts, isLoading } = useQuery({
      queryKey: ['getAllProducts', {
         page: 1,
         pageSize: 12,
         category: '',
         brand: '',
         attributeArray: [],
         min: 0,
         max: 999999
      }],
      queryFn: get_all_products,
   });
   return (
      <div className='container-ecommerce my-10  '>
         <div className='lg:grid xl:grid-cols-4 lg:grid-cols-3 hidden gap-5'>
            <Image
               width={300}
               height={450}
               className='rounded-md aspect-[2/3] object-cover border xl:flex hidden'
               src='/electronic_product_icons/selling_products.png'
               alt='selling products' />


            <div className=''>
               <h1 className=' text-2xl font-semibold'>Top Selling Products</h1>
               {!isLoading && homeproducts?.data?.slice(0, 4)?.map((item: any) => (
                  <div key={item?.id} className='flex items-center gap-3 my-5'
                     onMouseEnter={() => setHover(item?.id)}
                     onMouseLeave={() => setHover(null)}>
                     <Image
                        width={80}
                        height={80}
                        className='rounded-md aspect-square object-cover border mr-3 p-2 shadow-sm'
                        src={hover === item?.id ? 'https://i.ibb.co/84LcB2TF/ryzen-7-7700-01-200x200.webp' : 'https://i.ibb.co/C3YtTNXk/alpha-a6400-1-200x200.jpg'}
                        alt={item?.title} />
                     <div>
                        <h1 className='text-sm font-semibold'>{item?.title}</h1>
                        <p className='text-xs'>Price: ${item?.selling_price}</p>
                     </div>
                  </div>
               ))}

            </div>
            <div className=''>
               <h1 className=' text-2xl font-semibold'>On Sale Products</h1>
               {!isLoading && homeproducts?.data?.slice(0, 4)?.map((item: any) => (
                  <div key={item?.id} className='flex items-center gap-3 my-5'
                     onMouseEnter={() => setHover(item?.id)}
                     onMouseLeave={() => setHover(null)}>
                     <Image
                        width={80}
                        height={80}
                        className='rounded-md aspect-square object-cover border mr-3 p-2 shadow-sm'
                        src={hover === item?.id ? 'https://i.ibb.co/84LcB2TF/ryzen-7-7700-01-200x200.webp' : 'https://i.ibb.co/C3YtTNXk/alpha-a6400-1-200x200.jpg'}
                        alt={item?.title} />
                     <div>
                        <h1 className='text-sm font-semibold'>{item?.title}</h1>
                        <p className='text-xs'>Price: ${item?.selling_price}</p>
                     </div>
                  </div>
               ))}

            </div>
            <div className=''>
               <h1 className=' text-2xl font-semibold'>New Arrivals</h1>
               {!isLoading && homeproducts?.data?.slice(0, 4)?.map((item: any) => (
                  <div key={item?.id} className='flex items-center gap-3 my-5'
                     onMouseEnter={() => setHover(item?.id)}
                     onMouseLeave={() => setHover(null)}>
                     <Image
                        width={80}
                        height={80}
                        className='rounded-md aspect-square object-cover border mr-3 p-2 shadow-sm'
                        src={hover === item?.id ? 'https://i.ibb.co/84LcB2TF/ryzen-7-7700-01-200x200.webp' : 'https://i.ibb.co/C3YtTNXk/alpha-a6400-1-200x200.jpg'}
                        alt={item?.title} />
                     <div>
                        <h1 className='text-sm font-semibold'>{item?.title}</h1>
                        <p className='text-xs'>Price: ${item?.selling_price}</p>
                     </div>
                  </div>
               ))}

            </div>

         </div>
         <div className='lg:hidden'>
            <div >
               <h1 className='my-10 text-2xl font-semibold'>New Arrivals</h1>
               <Swiper
                  slidesPerView={4}
                  spaceBetween={30}
                  breakpoints={{
                     320: {
                        slidesPerView: 2,
                        spaceBetween: 30
                     },
                     640: {
                        slidesPerView: 4,
                        spaceBetween: 30
                     },
                     1024: {
                        slidesPerView: 6,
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
                     !isLoading && homeproducts?.data?.map((item: any) =>
                        <SwiperSlide style={{ width: '250' }} className='border ' key={item.id}>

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
                        </SwiperSlide>)}
               </Swiper>
            </div>

            <div >
               <h1 className='my-10 text-2xl font-semibold'>Top Selling Products</h1>
               <Swiper
                  slidesPerView={4}
                  spaceBetween={30}
                  breakpoints={{
                     320: {
                        slidesPerView: 2,
                        spaceBetween: 30
                     },
                     640: {
                        slidesPerView: 4,
                        spaceBetween: 30
                     },
                     1024: {
                        slidesPerView: 6,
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
                     !isLoading && homeproducts?.data?.map((item: any) =>
                        <SwiperSlide style={{ width: '250' }} className='border ' key={item.id}>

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
                        </SwiperSlide>)}
               </Swiper>
            </div>
            <div >
               <h1 className='my-10 text-2xl font-semibold'>On Sale Products</h1>
               <Swiper
                  slidesPerView={4}
                  spaceBetween={30}
                  breakpoints={{
                     320: {
                        slidesPerView: 2,
                        spaceBetween: 30
                     },
                     640: {
                        slidesPerView: 4,
                        spaceBetween: 30
                     },
                     1024: {
                        slidesPerView: 6,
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
                     !isLoading && homeproducts?.data?.map((item: any) =>
                        <SwiperSlide style={{ width: '250' }} className='border ' key={item.id}>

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
                        </SwiperSlide>)}
               </Swiper>
            </div>
         </div>

      </div>
   )
}

export default SellingProducts