
import React from 'react'
import Card3 from './_components/card3';
import Card4 from './_components/card4';
import Card5 from './_components/card5';
import Card6 from './_components/card6';
import CategoryBox from './_components/_others/category-box';
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';

const treeData = [
   {
      value: 'parent 1',
      title: 'parent 1',
      children: [
         {
            value: 'parent 1-0',
            title: 'parent 1-0',
            children: [
               {
                  value: 'leaf1',
                  title: 'leaf1',
               },
               {
                  value: 'leaf2',
                  title: 'leaf2',
               },
               {
                  value: 'leaf3',
                  title: 'leaf3',
               },
               {
                  value: 'leaf4',
                  title: 'leaf4',
               },
               {
                  value: 'leaf5',
                  title: 'leaf5',
               },
               {
                  value: 'leaf6',
                  title: 'leaf6',
               },
            ],
         },
         {
            value: 'parent 1-1',
            title: 'parent 1-1',
            children: [
               {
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
   {
      id: 8,
      name: "Smartphone",
      price: 699.99,
      image: "/product_image/model.png",
      hoveredImage: "/product_image/bag.png",
   },
];

const categories = [
   {
      value: "everything",
      label: "everything",
   },
   {
      value: "best selling",
      label: "best selling",
   },
   {
      value: "Top",
      label: "Top",
   },

]
function Shop1() {
   const [value, setValue] = useState<string>();

  const onChange = (newValue: string) => {
    setValue(newValue);
  };

  const onPopupScroll: TreeSelectProps['onPopupScroll'] = (e) => {
    console.log('onPopupScroll', e);
  };
   return (
      <div className='bg-white my-10 px-8 lg:px-10'>
         <h1 className='text-center text-2xl my-10 font-semibold'>Explore Our Shop</h1>
         <div className='text-2xl my-10'>
            <div className='flex flex-col items-start justify-center'>
               <span className='flex gap-3'><h1>You&apos;re looking for</h1> <CategoryBox categorylist={categories} /> in  <TreeSelect
                  showSearch
                  style={{ width: '100%' }}
                  value={value}
                  dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
                  placeholder="Please select"
                  allowClear
                  treeDefaultExpandAll
                  onChange={onChange}
                  treeData={treeData}
                  onPopupScroll={onPopupScroll}
               />
               </span>
            </div>

         </div>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            {
               products.map(item => {
                  return <Card6 key={item?.id} item={item} />
               })
            }
         </div>
      </div>
   )
}

export default Shop1