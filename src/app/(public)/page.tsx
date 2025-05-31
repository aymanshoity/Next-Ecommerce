
//  import Header from "@/components/ecommerce_layouts/headers/header";

import BannerSlider from "@/components/ecommerce_layouts/landing_page_layout/clothing/banner/slider";
import BasicCategory from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/basic";
import GridedCategory from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/grid";
import Grid3 from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/grid3";
import Offer from "@/components/ecommerce_layouts/landing_page_layout/clothing/offer/offer";
import NewArrivalProducts from "@/components/ecommerce_layouts/landing_page_layout/clothing/products/new_arrival";
import { ClientsDiary } from "@/components/ecommerce_layouts/landing_page_layout/clothing/testimonial.tsx/clients_diary";

export default function Home() {
  return (
    <>
    <BannerSlider/>
   {/* <BasicCategory/> */}
   {/* <GridedCategory/> */}
   <Grid3/>
   {/* <HomeProducts/> */}
   <NewArrivalProducts/>
   {/**/}
   <Offer/>
   <ClientsDiary/>
   
    </>
  );
}
