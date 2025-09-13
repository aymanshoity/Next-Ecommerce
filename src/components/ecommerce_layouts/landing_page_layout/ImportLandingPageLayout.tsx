"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import {  fetchShopPageLayout,  } from "@/actions/websiteActions/landingpageActions";
import { Shops, ShopKey,} from '@/utils/components/component-list'


function ImportLandingPageLayout() {

  
  const { data: shop_layout,isLoading ,error } = useQuery({
      queryKey: ['shop_layout',],
      queryFn: fetchShopPageLayout,
    });
console.log(shop_layout)
  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product</p>;
const shopLayout=String(shop_layout?.layout?.name).toLocaleLowerCase().replaceAll(" ","")

  const ShopComponent =  shopLayout && Shops[shopLayout as ShopKey]
    ? Shops[shopLayout as ShopKey]
    : () => <div>⚠ Missing product Layout ({shopLayout})</div>
  console.log("Fetched layout:", shopLayout);

  return <div>
      <ShopComponent  />
    </div>;
}

export default ImportLandingPageLayout;
