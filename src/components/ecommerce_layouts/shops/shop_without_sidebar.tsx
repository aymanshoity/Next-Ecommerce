"use client"
import React, { useState } from 'react'
// import CategoryBox from './_components/_others/category-box';
import CategoryTree from './_components/_others/category-tree';
import { Button } from '@/components/ui/button';
import TabBar from './_components/_others/tabbar';
import Filter from './_components/_others/filter';
import FilterTop from './_components/_others/filter-top';
import SliderCard from './_components/slider-card';


const treeData = [
   {
      key: 'parent 1',
      value: 'parent 1',
      title: 'parent 1',
      children: [
         {
            key: 'parent 1-0',
            value: 'parent 1-0',
            title: 'parent 1-0',
            children: [
               {
                  key: 'leaf1',
                  value: 'leaf1',
                  title: 'leaf1',
               },
               {
                  key: 'leaf2',
                  value: 'leaf2',
                  title: 'leaf2',
               },
               {
                  key: 'leaf3',
                  value: 'leaf3',
                  title: 'leaf3',
               },
               {
                  key: 'leaf4',
                  value: 'leaf4',
                  title: 'leaf4',
               },
               {
                  key: 'leaf5',
                  value: 'leaf5',
                  title: 'leaf5',
               },
               {
                  key: 'leaf6',
                  value: 'leaf6',
                  title: 'leaf6',
               },
            ],
         },
         {
            key: 'parent 1-1',
            value: 'parent 1-1',
            title: 'parent 1-1',
            children: [
               {
                  key: 'leaf11',
                  value: 'leaf11',
                  title: <b style={{ color: '#08c' }}>leaf11</b>,
               },
            ],
         },
      ],
   },
];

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
const categories = [
   {
      key: "everything",
      value: "everything",
      title: "everything",
   },
   {
      key: "best selling",
      value: "best selling",
      title: "best selling",
   },
   {
      key: "Top",
      value: "Top",
      title: "Top",
   },
];
      
function Shop1() {
 
   return (
      <div className='bg-white my-10 px-8 lg:px-10'>
         <h1 className='text-center text-2xl my-10 font-semibold'>Explore Our Shop</h1>
         <div className=' my-10'>
            
            <div className='text-2xl flex flex-wrap gap-4 items-start justify-start'>
               <span className='flex flex-wrap gap-3 '><h1>You&apos;re looking for</h1> <CategoryTree categorylist={categories}/> in <CategoryTree categorylist={treeData}/> 
               </span>
               <Button variant={'default'}>Search</Button>
            </div>
            <p className='mt-5 mb-2'>Sort by-</p>
            <CategoryTree categorylist={categories}/>

         </div>
         <div className=' flex flex-row justify-between items-center my-10'>
            
           <TabBar/>
            <div>
            <p className='mt-5 mb-2'>Sort by-</p>
            <CategoryTree categorylist={categories}/>
            </div>

         </div>
         <div className=' flex flex-row justify-between items-center my-10'>
            
           <Filter/>
            <div>
            <p className='mt-5 mb-2'>Sort by-</p>
            <CategoryTree categorylist={categories}/>
            </div>

         </div>
         <div className=' flex flex-row justify-between items-center my-10'>
            <TabBar/>
           <Filter/>
            

         </div>
         <div className=' flex flex-row justify-between items-center my-10'>
            <TabBar/>
           <FilterTop/>
            

         </div>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            {
               products.map(item => {
                  return <SliderCard key={item?.id} item={item} />
               })
            }
         </div>
      </div>
   )
}

export default Shop1