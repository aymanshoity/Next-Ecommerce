import ElectronicsLayout from "@/components/ecommerce_layouts/landing_page_layout/electronics/electronics_layout/ElectronicsLayout";
import ImportLandingPageLayout from "@/components/ecommerce_layouts/landing_page_layout/ImportLandingPageLayout";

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
      {/* <ElectronicsLayout/> */}
      <ImportLandingPageLayout/>
    </>
  );
}
