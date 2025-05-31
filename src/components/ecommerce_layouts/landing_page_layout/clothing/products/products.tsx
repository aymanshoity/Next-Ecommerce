// "use client"
// import Image from 'next/image';
// import Link from 'next/link';
// import React, { useEffect, useState,useRef } from 'react'
// import { ChartNoAxesColumnDecreasing, Heart } from 'lucide-react';
// // Import Swiper React components
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Separator } from '@/components/ui/separator'
// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

// // import required modules
// import { FreeMode, Pagination,Navigation } from 'swiper/modules';
// import { get_all_products, getAllProducts } from '@/actions/productActions/productActions';
// import { useQuery } from '@tanstack/react-query';




// type Product = {
//   id: number;
//   image: string;
//   title: string;
//   selling_price: number;
//   // add other fields as needed
// };


// //console.log(products);


// // function HomeProducts() {
// //   const [hover, setHover] = useState<number | null>(null)
// //      const { data: homeproducts, isLoading  } = useQuery({ 
// //        queryKey: ['getAllProducts', { page: 1, pageSize: 12 }], 
// //        queryFn: get_all_products,
// //     });
   
// //    return (
// //       <div className='w-[95%] mx-auto my-10 '>
// //          <h1 className='my-5 text-2xl font-semibold'>Our Products</h1>
// //          <Separator className="my-4 bg-black" />
// //         <Swiper
// //           slidesPerView={4}
// //           spaceBetween={30}
// //           breakpoints={{
// //             320:{
// //                slidesPerView:1,
// //                spaceBetween:30
// //             },
// //             640:{
// //                slidesPerView:2,
// //                spaceBetween:30
// //             },
// //             1024:{
// //                slidesPerView:4,
// //                spaceBetween:30
// //             }
// //           }}
// //           freeMode={true}
// //           navigation={true}
// //          //  pagination={{
// //          //    clickable: true,
// //          //  }}
// //           modules={[FreeMode, Pagination,Navigation]}
// //           className="mySwiper "
// //         >
// //           {
// //                 homeproducts?.data?.map((item) => <SwiperSlide style={{width:'250'}} className='border ' key={item.id}>
                  
// //                    <Link href={`/shop/${item.id}`}  className=' relative product_card hover:shadow-2xl'
// //                    onMouseEnter={() => setHover(item?.id)}
// //                    onMouseLeave={() => setHover(null)}
// //                    >

// //                       <Image
// //                        height={350} width={250}  style={{width:'100%'}}
// //                         loading="lazy" src={ hover === item?.id ? 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg': 'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg'}
// //                          alt='image1' 
// //                          className=''
// //                          />
                 

// //                       <div className='p-2 details bg-white'>
// //                          <span className=''>
// //                             <p className='my-2 text-xl font-semibold'>{item?.title}</p>
// //                             <p className=''>{item?.selling_price} $</p>
// //                          </span>
// //                          <Link href={`/shop/${item?.id}`}></Link>
// //                          <span className='flex justify-between cart'><span>Details</span><span>
// //                             {/* <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span> */}
// //                          </span></span>
// //                       </div>
// //                    </Link>
// //                    </SwiperSlide>)
               
// //              }
          
          
          
// //         </Swiper>
// //       </div>
// //     );
// //    // return (
// //    //    <div className='bg-white my-10 w-full mx-auto border'>
// //    //       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  items-center justify-center'>
// //    //          {
// //    //             products.map(item => {
// //    //                return <Link href='#' key={item.id} className=' relative product_card hover:shadow-2xl'
// //    //                onMouseEnter={() => setHover(item.id)}
// //    //                onMouseLeave={() => setHover(null)}
// //    //                >

// //    //                   <Image
// //    //                    height={350} width={250} 
// //    //                     loading="lazy" src={ item?.image}
// //    //                      alt='image1' 
// //    //                      className='transition-transform duration-2000 ease-in-out transform hover:scale-110 hover:opacity-80'
// //    //                      />
                 

// //    //                   <div className='p-2 details bg-white'>
// //    //                      <span className=''>
// //    //                         <p className='my-2 text-xl font-semibold'>{item?.name}</p>
// //    //                         <p className=''>{item?.price} $</p>
// //    //                      </span>
// //    //                      <span className='flex justify-between cart'><span>Add to Cart</span><span>
// //    //                         <span className='flex gap-5'><Heart /> <Modal1 item={item} /></span>
// //    //                      </span></span>
// //    //                   </div>
// //    //                </Link>
// //    //             })
// //    //          }
// //    //       </div>
// //    //    </div>
// //    // )
// // }

// export default HomeProducts