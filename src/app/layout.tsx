
import QueryProvider from "@/components/QueryProvider";
import "./globals.css";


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
        {children}
        </QueryProvider>
      </body>
    </html>
    
  );
}
