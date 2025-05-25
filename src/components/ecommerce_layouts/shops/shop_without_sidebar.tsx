"use client"
import React, { useEffect, useRef, useState } from 'react'
import SliderCard from './_components/slider-card';
import { get_all_products, getAllProducts } from '@/actions/productActions/productActions';
import { useQuery } from '@tanstack/react-query';

const products = [
   {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
   },
   {
      id: 2,
      name: "Smartwatch",
      price: 149.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
   },
   {
      id: 3,
      name: "Gaming Mouse",
      price: 49.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
   },
   {
      id: 4,
      name: "Mechanical Keyboard",
      price: 89.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
   {
      id: 5,
      name: "4K Monitor",
      price: 299.99,
      image: "/product_image/bag.png",
      hoveredImage: "/product_image/electronic.png",
   },
   {
      id: 6,
      name: "Bluetooth Speaker",
      price: 79.99,
      image: "/product_image/electronic.png",
      hoveredImage: "/product_image/shirt.png",
   },
   {
      id: 7,
      name: "Portable SSD",
      price: 129.99,
      image: "/product_image/shirt.png",
      hoveredImage: "/product_image/model.png",
   },
];


function Shop1() {
   const [reload, setReload] = useState<boolean>(true);
   // const [products,setProducts]=useState<any[]>([])
   const productProps = useRef({
      page: 1,
      pageSize: 12
   })
     const { data: products, isLoading  } = useQuery({ 
       queryKey: ['getAllProducts', { page: productProps.current.page, pageSize: productProps.current.pageSize }], 
       queryFn: get_all_products,
    });
   // useEffect(() => {
   //    getAllProducts(productprops.current)
   //       .then(result => {
   //           console.log(result)
   //          if(result.data){
   //             setProducts(result.data)
   //          }
          
   //       })

   // }, [reload])
   return (
      <div className='bg-white  '>


         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {
               products?.map(item => {
                  return <SliderCard key={item?.id} item={item} />
               })
            }
         </div>
      </div>
   )
}

export default Shop1