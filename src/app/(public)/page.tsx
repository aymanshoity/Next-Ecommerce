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
import TechImageGrid from "@/components/ecommerce_layouts/landing_page_layout/electronics/banner/grid";
import TechSlider from "@/components/ecommerce_layouts/landing_page_layout/electronics/banner/slider";

import TechCategory from "@/components/ecommerce_layouts/landing_page_layout/electronics/category/category";
import TechLocation from "@/components/ecommerce_layouts/landing_page_layout/electronics/location/location";
import TechOffer from "@/components/ecommerce_layouts/landing_page_layout/electronics/offer/offer";
import TechProducts from "@/components/ecommerce_layouts/landing_page_layout/electronics/products/products";
import SellingProducts from "@/components/ecommerce_layouts/landing_page_layout/electronics/sale/sellingProducts";
import TechServices from "@/components/ecommerce_layouts/landing_page_layout/electronics/services/services";
export const metadata = {
  title: "Amart Cart-HomePage",
  description: "Welcome to the landing page",
  keywords: [
    "eCommerce SaaS",
    "Online Store Builder",
    "Clothing eCommerce",
    "Beauty Store Platform",
    "Electronics Shop Online",
    "Home Decor Website",
  ],
  openGraph: {
    title: "Amart Cart-HomePage",
    description: "We provide SAAS E-commerce for different industries",
    images: ["https://i.ibb.co/sd992LZc/amarcartlogo.png"],
    url: "https://next-ecommerce-five-wheat.vercel.app/",
  },
  twitter: {
    title: "Amart Cart-HomePage",
    description: "We provide SAAS E-commerce for different industries",
    images: ["https://i.ibb.co/sd992LZc/amarcartlogo.png"],
    card: "summary_large_image",
    creator: "The ICT Hub",
  },
  metadataBase: new URL("https://yourdomain.com"),
};
export default function Home() {
  return (
    <>
      {/* clothing  */}
      <BannerSlider />
      <ProductCollections />
      <Grid3 />
      <NewArrivalProducts />
      <Offer />
      <Address />
      <ClientsDiary />
      {/* electronic product */}
      {/* <Dropdown /> */}
      {/* <TechSlider />
      <TechServices />
      <TechCategory />
      <TechLocation />
      <TechOffer/>
      <TechProducts />
      
      <TechImageGrid/>
      <SellingProducts/>  */}
    </>
  );
}
