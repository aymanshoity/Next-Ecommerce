
"use client"
// import Image from 'next/image'
import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import AnimatedSlider from './_card_description/animated(slider)'
import ImageSlider from './_card_images/slider2'
import Link from 'next/link'
import CardImage4 from './_card_images/card_image4_hover_flip'
import CardImage1 from './_card_images/card_image1'
import { ProductProps, Variation, ProductImage,ImageData } from "./type";
import { fetchShopPageCardLayout } from '@/actions/websiteActions/landingpageActions'
import { useQuery } from '@tanstack/react-query'
import { CardBodyType, CardImageType, CardsBodyTypeKey, CardsImageTypeKey } from '@/utils/components/component-list'

function CardComponent({ item }: ProductProps) {
const { data: shop_card_layout,isLoading ,error } = useQuery({
      queryKey: ['shop_card_layout',],
      queryFn: fetchShopPageCardLayout,
    });
// console.log(shop_card_layout)
  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product</p>;
const shopCardImageLayout=shop_card_layout?.image_effect.toLocaleLowerCase()
const shopCardBodyLayout=shop_card_layout?.body_layout.toLocaleLowerCase()
//   console.log("Fetched layout:", shopCardImageLayout,shopCardBodyLayout);
 const ShopCardImageComponent =  shopCardImageLayout && CardImageType[shopCardImageLayout as CardsImageTypeKey] ? CardImageType[shopCardImageLayout as CardsImageTypeKey]: () => <div>⚠ Missing Shop Image Layout ({shopCardImageLayout})</div>
const ShopCardBodyComponent =  shopCardBodyLayout && CardBodyType[shopCardBodyLayout as CardsBodyTypeKey] ? CardBodyType[shopCardBodyLayout as CardsBodyTypeKey]: () => <div>⚠ Missing Shop Body Layout ({shopCardBodyLayout})</div>



   return (
      <div key={item?.id} className='relative product_card hover:shadow-xl h-fit'
      >
         {/* <ImageSlider item={{ ...item, id: item.id }} /> */}
          <ShopCardImageComponent item={{ ...item, id: item.id }} />
         <ShopCardBodyComponent item={{ ...item, id: item.id }}  />
         <Badge className='absolute top-6 left-6 size-12 rounded-full'>20%</Badge>
      </div>
   )
}

export default CardComponent