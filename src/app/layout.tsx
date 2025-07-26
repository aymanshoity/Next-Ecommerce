import QueryProvider from "@/components/QueryProvider";
import "./globals.css";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import '@ant-design/v5-patch-for-react-19';
import { Metadata } from "next";
export const metadata:Metadata = {
   title: "Amar Cart",
   description: "We provide SAAS E-commerce for different industries",
   keywords: [
    "ecommerce SaaS platform",
    "build online store",
    "fashion ecommerce",
    "beauty product store",
    "electronics shop builder",
    "home decor website builder",
    "no-code ecommerce",
    "multi-industry ecommerce solution",
    "online shop for clothing",
    "sell beauty products online",
    "launch gadget store",
    "home decor ecommerce website",
    "custom ecommerce builder",
    "subscription ecommerce software",
  ],
  openGraph:{
    title: "Amar Cart",
   description: "We provide SAAS E-commerce for different industries",
   images:['https://i.ibb.co/sd992LZc/amarcartlogo.png'],
   url:"https://next-ecommerce-five-wheat.vercel.app/"
  },
  twitter:{
    title: "Amar Cart",
   description: "We provide SAAS E-commerce for different industries",
   images:['https://i.ibb.co/sd992LZc/amarcartlogo.png'],
   card:'summary_large_image',
   creator:'The ICT Hub'
  }
 };
export default function RootLayout({ children,}: Readonly<{children: React.ReactNode;}>) {
  
  
  return (

    <html lang="en">
      <body
        className="antialiased min-h-screen"
      >
        
            <QueryProvider >
              <AntdRegistry>
               
                {children}</AntdRegistry>
            </QueryProvider>
        

      </body>
    </html>

  );
}
