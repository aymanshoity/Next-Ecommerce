import React, { useState } from 'react'
import ProductInfo from '../product-description/others/ProductInfo/product_info';
import ProductImageSlider2 from '../image/image-slider2';
import CartAction_DropdownVertical from '../product-description/cart-action_dropdown_vertical';
import ColoredSquaredButtonSelectAttribute from '../product-description/others/colored_squared_button_selection_attribute';
import userList from '../../../../../../user.json'
import { ProductTabs, ProductTabsKey } from '@/utils/components/component-list'
type Category = {
  id: number;
  title: string;
  slug: string;
  description: string;
  parent_id: number | null;
  createdAt?: string;
  updatedAt?: string;
  is_vat_included: boolean;
};

interface ImageData {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
  key: string;
  is_cover: boolean;
}

interface ProductProps {
  product: {
    id: number;
    title: string;
    slug: string;
    description: string;
    brand: string | null;
    brand_id: number | null;
    category: Category;
    category_id: number;
    images: ImageData[]; // or a more specific type if images are objects
    purchase_price: number;
    selling_price: number;
    discount: number;
    createdAt: string;
    updatedAt: string;
    variations: any[];
    is_vat_included: boolean;
    short_description: string
    long_description: string
  };
  allAttributes: any; // Replace 'any' with a more specific type if known
  productLayout:any
}

function ProductDetails5({ product, allAttributes ,productLayout}: ProductProps) {
  console.log(productLayout?.tab_layout.toLocaleLowerCase())
    const product_tab_layout=productLayout?.tab_layout.toLocaleLowerCase()
    const ProductTabComponent = product_tab_layout && ProductTabs[product_tab_layout as ProductTabsKey] ? ProductTabs[product_tab_layout as ProductTabsKey]:()=>
  <div>⚠ Missing product tab Layout ({product_tab_layout})</div>
  const [selectedAttributes, setSelectedAttributes] = useState({});
  const [selectedVariation, setSelectedVariation] = useState(null);
  return (
    <div className=' w-full'>
    <div className='xl:grid  hidden xl:grid-cols-3  gap-10 w-full'>
      <ProductInfo
        product={product}
        allAttributes={allAttributes}

      />
      <ProductImageSlider2 />
      <ColoredSquaredButtonSelectAttribute
        product={product}
        allAttributes={allAttributes}
        selectedVariation={selectedVariation}
        setSelectedVariation={setSelectedVariation}
        selectedAttributes={selectedAttributes}
        setSelectedAttributes={setSelectedAttributes}

      />
      
    </div>
    <div className='w-full '>
        <ProductTabComponent product={product} allAttributes={allAttributes.data}/>
      </div>
    </div>
  )
}

export default ProductDetails5