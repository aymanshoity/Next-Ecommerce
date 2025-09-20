"use client"
import { fetchShopPageLayout } from '@/actions/websiteActions/landingpageActions';
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { Cart, CartKey } from "@/utils/components/component-list";


function ImportCartComponent() {
   const { data: shop_layout, isLoading, error } = useQuery({
      queryKey: ['shop_layout',],
      queryFn: fetchShopPageLayout,
   });
   console.log(shop_layout)
   if (isLoading) return <p>Loading product...</p>;
   if (error) return <p>Error loading product</p>;
   const cart_layout = String(shop_layout?.cart_layout).toLocaleLowerCase().replace(" ", "_")
   const CartComponent = cart_layout && Cart[cart_layout as CartKey]
      ? Cart[cart_layout as CartKey]
      : () => <div>⚠ Missing Cart ({cart_layout})</div>;

   return (
      <div>
         <CartComponent />
      </div>
   )
}

export default ImportCartComponent