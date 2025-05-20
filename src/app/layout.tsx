

import QueryProvider from "@/components/QueryProvider";
import "./globals.css";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import '@ant-design/v5-patch-for-react-19';
import userList from '../../user.json'
import { Headers, HeaderKey } from '@/utils/components/component-list'
const navMenu = [
  {
    title: "Home",
    path: "/",
    icon: 'House',
    menuType: "none",
    children: [],
  },
  {
    title: "Shop",
    path: "/shop",
    icon: 'Store',
    menuType: "megaMenu",
    children: [
      {
        title: "Men",
        path: "/shop/men",
        children: [
          {
            title: "T-Shirts",
            path: "/shop/men/t-shirts",
            children: [],
          },
          {
            title: "Jeans",
            path: "/shop/men/jeans",
            children: [],
          },
        ],
      },
      {
        title: "Women",
        path: "/shop/women",
        children: [
          {
            title: "Dresses",
            path: "/shop/women/dresses",
            children: [],
          },
          {
            title: "Shoes",
            path: "/shop/women/shoes",
            children: [],
          },
        ],
      },
    ],
  },
  {
    title: "Categories",
    path: "/categories",
    icon: 'List',
    menuType: "simpleDropdown",
    children: [
      {
        title: "Electronics",
        path: "/categories/electronics",
        children: [],
      },
      {
        title: "Books",
        path: "/categories/books",
        children: [],
      },
      {
        title: "Toys",
        path: "/categories/toys",
        children: [],
      },
    ],
  },
  {
    title: "Blog",
    path: "/blog",
    icon: 'FileText',
    menuType: "none",
    children: [],
  },
  {
    title: "Contact",
    path: "/contact",
    icon: 'Phone',
    menuType: "none",
    children: [],
  },
];
export default function RootLayout({ children,}: Readonly<{children: React.ReactNode;}>) {
  
  // const email = 'john.doe@gmail.com'
  // const layout = userList[email]
  // const HeaderComponent = Headers[layout.header as HeaderKey];
  return (

    <html lang="en">
      <body
        className="antialiased min-h-screen"
      >
        
            <QueryProvider >
              <AntdRegistry>
                {/* <HeaderComponent navMenu={navMenu} /> */}
                {children}</AntdRegistry>
            </QueryProvider>
        

      </body>
    </html>

  );
}
