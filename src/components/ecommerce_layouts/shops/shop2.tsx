
import React from 'react'
import Card6 from './_components/card6';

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
   {
      id: 8,
      name: "Smartphone",
      price: 699.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
];
function Shop2() {
   return (
      <div className='bg-white my-10 w-full border border-red-500 px-8 lg:px-10'>
         <h1 className='text-center text-2xl  my-10 font-semibold'>Explore Our Shop</h1>
         <section className='w-full flex gap-10'>
            <div className='w-1/4 border flex flex-col lg:p-4'>
            <h1 className='font-semibold'>Filter By</h1>
            <div>
               <h1 className='font-semibold text-sm text-stone-500 my-3'>Category</h1>
              
            </div>
            </div>
            <div className='w-3/4 border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
               {
                  products.map(item => {
                     return <Card6 key={item?.id} item={item} />
                  })
               }

            </div>
         </section>

      </div>
   )
}

export default Shop2