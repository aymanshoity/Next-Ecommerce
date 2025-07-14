
//  import Header from "@/components/ecommerce_layouts/headers/header";

import Address from "@/components/ecommerce_layouts/landing_page_layout/clothing/address/address";
import BannerBasic from "@/components/ecommerce_layouts/landing_page_layout/clothing/banner/basic";
import BannerSlider from "@/components/ecommerce_layouts/landing_page_layout/clothing/banner/slider";
import BasicCategory from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/basic";
import GridedCategory from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/grid";
import ProductCollections from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/grid2";
import Grid3 from "@/components/ecommerce_layouts/landing_page_layout/clothing/category/grid3";
import Offer from "@/components/ecommerce_layouts/landing_page_layout/clothing/offer/offer";
import NewArrivalProducts from "@/components/ecommerce_layouts/landing_page_layout/clothing/products/new_arrival";
import { ClientsDiary } from "@/components/ecommerce_layouts/landing_page_layout/clothing/testimonial.tsx/clients_diary";
import Dropdown from "@/components/ecommerce_layouts/landing_page_layout/electronics/banner/Dropdown/dropdown";
import TechSlider from "@/components/ecommerce_layouts/landing_page_layout/electronics/banner/slider";
import TechCategory from "@/components/ecommerce_layouts/landing_page_layout/electronics/category/category";
import TechLocation from "@/components/ecommerce_layouts/landing_page_layout/electronics/location/location";
import TechProducts from "@/components/ecommerce_layouts/landing_page_layout/electronics/products/products";
import TechServices from "@/components/ecommerce_layouts/landing_page_layout/electronics/services/services";

export default function Home() {
  return (
    <>
      {/* clothing  */}
      <BannerSlider />
      <ProductCollections/>
      <Grid3 />
      <NewArrivalProducts />
      {/* <BannerBasic/> */}
      <Offer />
      <Address/>
      <ClientsDiary />
      {/* electronic product */}
      {/* <Dropdown />
      <TechSlider />
      <TechServices />
      <TechCategory />
      <TechLocation />
      <TechProducts />  */}
    </>
  );
}
