"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState,useRef } from 'react'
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
import { FreeMode, Pagination,Navigation } from 'swiper/modules';
import { getAllProducts } from '@/actions/productActions/productActions';
type ItemIdProps = {
  id: number;
};






//console.log(products);


function RelatedProduct({id}:ItemIdProps) {
   const [hover, setHover] = useState<number | null>(null)
   console.log(id)

   useEffect(()=>{
      getAllProducts()
   },[])
   return (
      <div className='w-full my-10 '>
         <h1 className="text-3xl my-5">Related Product</h1>
        <Swiper
          slidesPerView={4}
          spaceBetween={30}
          breakpoints={{
            320:{
               slidesPerView:1,
               spaceBetween:30
            },
            640:{
               slidesPerView:2,
               spaceBetween:30
            },
            1024:{
               slidesPerView:4,
               spaceBetween:30
            }
          }}
          freeMode={true}
          navigation={true}
         //  pagination={{
         //    clickable: true,
         //  }}
          modules={[FreeMode, Pagination,Navigation]}
          className="mySwiper "
        >
          {
                products.map(item => <SwiperSlide style={{width:'250'}} className='border ' key={item.id}>
                  
                   <Link href='#'  className=' relative product_card hover:shadow-2xl'
                   onMouseEnter={() => setHover(item.id)}
                   onMouseLeave={() => setHover(null)}
                   >

                      <Image
                       height={350} width={250}  style={{width:'100%'}}
                        loading="lazy" src={ hover === item.id? item?.hoveredImage : item?.image}
                         alt='image1' 
                         className=''
                         />
                 

                      <div className='p-2 details bg-white'>
                         <span className=''>
                            <p className='my-2 text-xl font-semibold'>{item?.name}</p>
                            <p className=''>{item?.price} $</p>
                         </span>
                         <span className='flex justify-between cart'><span>Add to Cart</span><span>
                            <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
                         </span></span>
                      </div>
                   </Link>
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