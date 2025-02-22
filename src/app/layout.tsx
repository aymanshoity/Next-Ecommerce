
import "./globals.css";
import { metadata } from "@/utils/Metadata";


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
        
       
        {children}
      </body>
    </html>
  );
}
