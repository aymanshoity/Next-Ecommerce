import React from 'react'
import { Rating } from "@smastrom/react-rating";
import '@smastrom/react-rating/style.css'
import TiptapDisplay from '@/components/ui/tiptapdisplay';
type Category = {
   id: number;
   title: string;
   slug: string;
   description: string;
   parent_id: number | null;
   createdAt?: string;
   updatedAt?: string;
};

interface ImageData {
   id: number;
   product_id: number;
   attribute_variation_id: number;
   image: string;
   key: string;
   is_cover: boolean;
}
type CartItem = {
   id: number;
   name: string;
   price: number;
   quantity: number;
   vat: number;
   discount: number;
   variation: string;
   image: string;
   is_vat_included: boolean,
};

interface ProductProps {
   product: {
      id: number;
      title: string;
      slug: string;
      short_description: string;
      long_description: string;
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
      variations: any[]; // replace 'any' with a specific type if you know it
      is_vat_included: boolean,
   };
   allAttributes: any; // Replace 'any' with a more specific type if available
   }

function ProductInfo({
   product,
   allAttributes,
  
}: ProductProps) {
  return (
      <div className="mb-8">
                <h1 className='text-2xl mb-3'>{product?.title}</h1>
                {product?.short_description &&
                   <TiptapDisplay
                      content={product?.short_description}
                   //  className="text-muted-foreground"
                   />
                }
                <Rating className='mb-1'
                   style={{ maxWidth: 80 }}
                   value={4}
                   readOnly
                /> 
                <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
    
             </div>
  )
}

export default ProductInfo