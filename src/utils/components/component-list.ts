import CartDrawer from "@/components/ecommerce_layouts/cart/cart_drawer";
import CartPage from "@/components/ecommerce_layouts/cart/cart_page";
import Footer1 from "@/components/ecommerce_layouts/footers/footer1";
import Footer2 from "@/components/ecommerce_layouts/footers/footer2";
import Footer3 from "@/components/ecommerce_layouts/footers/footer3";
import Footer4 from "@/components/ecommerce_layouts/footers/footer4";
import Footer5 from "@/components/ecommerce_layouts/footers/footer5";
import Footer6 from "@/components/ecommerce_layouts/footers/footer6";
import Header1 from "@/components/ecommerce_layouts/headers/header";
import Header2 from "@/components/ecommerce_layouts/headers/header2";
import Header3 from "@/components/ecommerce_layouts/headers/header3";
import Header4 from "@/components/ecommerce_layouts/headers/header4";
import Header5 from "@/components/ecommerce_layouts/headers/header5";
import Header6 from "@/components/ecommerce_layouts/headers/header6";
import Header7 from "@/components/ecommerce_layouts/headers/header7";
import Header8 from "@/components/ecommerce_layouts/headers/header8";
import Header9 from "@/components/ecommerce_layouts/headers/header9";
import SubHeader1 from "@/components/ecommerce_layouts/headers/subheader1";
import { SubHeader2 } from "@/components/ecommerce_layouts/headers/subheader2";
import { BasicProductPage } from "@/components/ecommerce_layouts/product/basic_product_page";
import { ClassicProductPage } from "@/components/ecommerce_layouts/product/classic_product_page";
import { ModernProductPage } from "@/components/ecommerce_layouts/product/modern_product_page";
import { SimpleProductPage } from "@/components/ecommerce_layouts/product/simple_product_page";
import { TilesProductPage } from "@/components/ecommerce_layouts/product/tiles_product_page";
import Animated from "@/components/ecommerce_layouts/shops/_components/_card_description/animated";
import Basic from "@/components/ecommerce_layouts/shops/_components/_card_description/basic";
import CardImage1 from "@/components/ecommerce_layouts/shops/_components/_card_images/card_image1";
import CardImage2 from "@/components/ecommerce_layouts/shops/_components/_card_images/card_image2_basic";
import CardImage3 from "@/components/ecommerce_layouts/shops/_components/_card_images/card_image3_zoom";
import CardImage4 from "@/components/ecommerce_layouts/shops/_components/_card_images/card_image4_hover_flip";
import CardImage5 from "@/components/ecommerce_layouts/shops/_components/_card_images/card_image5_hover_scale";
import CardBodyAnimatedSlider  from "@/components/ecommerce_layouts/shops/_components/_card_description/animated(slider)"
import CardBodyAnimated  from "@/components/ecommerce_layouts/shops/_components/_card_description/animated"
import CardBodyBasic  from "@/components/ecommerce_layouts/shops/_components/_card_description/basic"
import FilterDropdown from "@/components/ecommerce_layouts/shops/_components/_others/filter-dropdown";
import FilterRightDrawer from "@/components/ecommerce_layouts/shops/_components/_others/filter-right-drawer";
import FilterSideBar2 from "@/components/ecommerce_layouts/shops/_components/_others/filter-sidebar2";
import BasicCard from "@/components/ecommerce_layouts/shops/_components/basic-card";
// import SliderCard from "@/components/ecommerce_layouts/shops/_components/slider-card";
import Shop2 from "@/components/ecommerce_layouts/shops/shop_with_sidebar";
import Shop1 from "@/components/ecommerce_layouts/shops/shop_without_sidebar";
import ProductTab1 from "@/components/ecommerce_layouts/product/components/product-description/others/productTab2";
import ProductTab2 from "@/components/ecommerce_layouts/product/components/product-description/others/productTabs";
import ClothingLayout from "@/components/ecommerce_layouts/landing_page_layout/clothing/clothing_layout/ClothingLayout";
import ElectronicsLayout from "@/components/ecommerce_layouts/landing_page_layout/electronics/electronics_layout/ElectronicsLayout";

import type { FC } from "react"

export const Headers={
   header1: Header1,
   header2: Header2,
   header3: Header3,
   header4: Header4,
   header5: Header5,
   header6: Header6,
   header7: Header7,
   header8: Header8,
   header9: Header9,
}
export const SubHeaders={
    subheader1:SubHeader1,
    subheader2:SubHeader2
}
export const Layouts={
    clothing_layout:ClothingLayout,
    electronic_layout:ElectronicsLayout,
}

export const Footers={
   footer1: Footer1,
   footer2: Footer2,
   footer3: Footer3,
   footer4: Footer4,
   footer5: Footer5,
   footer6:Footer6,
}

export const Shops={
   shop1: Shop1,
   shop2: Shop2,
  
}
export const ProductTabs={
   singleProductTab1: ProductTab1,
   singleProductTab2: ProductTab2,
  
}
export const ShopPageFilters={
   filter_sidebar: FilterSideBar2,
   filter_dropdown: FilterDropdown,
   filter_drawer: FilterRightDrawer,
} 

export const ProductPages={
   productpage1: BasicProductPage,
   productpage2: ClassicProductPage,
   productpage3: ModernProductPage,
   productpage4: SimpleProductPage,
   productpage5: TilesProductPage,
   
}

export const Cart={
   cart_drawer:CartDrawer,
   cart_page:CartPage,
}

export const CardImageType={
   card_slider:CardImage1,
   card_basic:CardImage2,
   card_zoom:CardImage3,
   card_flip:CardImage4,
   card_scale:CardImage5,
}
export const CardBodyType={
   animated_slider:CardBodyAnimatedSlider,
   animated:CardBodyAnimatedSlider,
   basic:CardBodyAnimatedSlider,
   
}
export const CardType={
   normalCard:CardImage1,
   basicCard:CardImage2,
   zoomCard:CardImage3,
   hoverFlipCard:CardImage4,
   hoverScaleCard:CardImage5,
   
}




export type HeaderKey = keyof typeof Headers; 
export type FooterKey = keyof typeof Footers; 
export type LayoutKey = keyof typeof Layouts; 
export type ShopKey = keyof typeof Shops; 
export type ProductTabsKey = keyof typeof ProductTabs; 
export type ProductPagesKey = keyof typeof ProductPages; 
export type CartKey = keyof typeof Cart; 
export type CardsImageTypeKey = keyof typeof CardImageType; 
export type CardsBodyTypeKey = keyof typeof CardBodyType; 
export type ShopPageFilterKey = keyof typeof ShopPageFilters; 