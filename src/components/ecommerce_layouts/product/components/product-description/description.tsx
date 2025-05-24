"use client"
import * as React from "react"
// import { Button } from "@/components/ui/button";
import { Rating } from "@smastrom/react-rating";
// import { ChevronDown, Facebook, Heart, Instagram, Loader2, Minus, Plus, Share2, Twitter, Youtube } from "lucide-react";
import '@smastrom/react-rating/style.css'
// import { useState } from "react";
// import SelectAttribute from "./others/selection_attribute";
import AdditionalInfo from "./others/additional-info";
import Reviews from "./others/reviews";

type Category = {
   id: number;
   title: string;
   slug: string;
   description: string;
   parent_id: number | null;
   createdAt?: string;
   updatedAt?: string;
};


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
      images: string[]; // or a more specific type if images are objects
      purchase_price: number;
      selling_price: number;
      discount: number;
      createdAt: string;
      updatedAt: string;
      variations: any[]; // replace 'any' with a specific type if you know it
   };
}


function Description({ product }: ProductProps) {
   
   return (
      <div className=' '>
         <h1 className='text-4xl mb-3'>{product?.title}</h1>
         <p className='mb-2'>{product?.description}</p>
         <Rating className='mb-1'
            style={{ maxWidth: 80 }}
            value={4}
            readOnly
         />
         <p className='mb-5 text-xs text-gray-400'>4 Reviews</p>
         <p className='mb-5 text-4xl'>{product?.selling_price} $</p>

         <p className='mb-1 text-xs '>SKU:</p>
         <p className='mb-1 text-xs '>Category: {product?.category?.title}</p>
         <p className='mb-5 text-xs '>Tag:</p>
         <hr />
         <div className="flex xl:justify-between gap-5 text-sm items-center my-5">
            <AdditionalInfo />
            <Reviews />
         </div>


      </div>
   )
}

export default Description