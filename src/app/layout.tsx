
import QueryProvider from "@/components/QueryProvider";
import "./globals.css";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import '@ant-design/v5-patch-for-react-19';



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
    <html lang="en">
      <body
        className="antialiased min-h-screen"
      >
        <QueryProvider >
        <AntdRegistry>{children}</AntdRegistry>
        </QueryProvider>
      </body>
    </html>
    
  );
}
