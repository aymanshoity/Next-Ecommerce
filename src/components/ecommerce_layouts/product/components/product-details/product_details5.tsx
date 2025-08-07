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
}

function ProductDetails5({ product, allAttributes }: ProductProps) {
  const email = 'john.doe@gmail.com'
  const layout = userList[email]
  const ProductTabComponent = ProductTabs[layout.product_tab as ProductTabsKey]
  const [selectedAttributes, setSelectedAttributes] = useState({});
  const [selectedVariation, setSelectedVariation] = useState(null);
  return (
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
  )
}

export default ProductDetails5