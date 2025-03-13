"use client"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";



export default function MobileMenu() {
   const path=usePathname()
   console.log(path)
   const [active, setActive] = useState('');
   useEffect(()=>{
      setActive(path)
   },[path])
   return (
      <Sheet>
         {/* Custom Trigger */}
         <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
               <Menu className="w-6 h-6" />
            </Button>
         </SheetTrigger>

         {/* Sidebar Content */}
         <SheetContent side="left" className="w-[250px]">
            <SheetTitle className="sr-only">Sidebar Menu</SheetTitle>
            <SheetHeader>
               <div className="">
                  <p className='m-2'>Search Product</p>
                  <Input className="  " type="text" placeholder="Search Product..." />
               </div>
            </SheetHeader>
            {/* <Collapsible>
               <CollapsibleTrigger className="flex items-center justify-between px-6 w-full">
               Home
               <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
               </CollapsibleTrigger>
               <CollapsibleContent>
                  Yes. Free to use for personal and commercial projects. No attribution
                  required.
               </CollapsibleContent>
            </Collapsible> */}


            <nav className="flex flex-col space-y-2 px-6">
               {/* <Link href="#" className="text-lg font-medium   p-2 rounded-md">Home</Link> */}
               <Link href="/" className={active ==='/'? 'text-red-600  text-lg font-bold   p-2':'text-lg font-medium   p-2'}>Home</Link>
               <Link href="#" className="text-lg font-medium   p-2 rounded-md">Shop</Link>
               <Link href="#" className="text-lg font-medium   p-2 rounded-md">Category</Link>
               <Link href="#" className="text-lg font-medium   p-2 rounded-md">Cart</Link>
               <Link href="#" className="text-lg font-medium   p-2 rounded-md">My Account</Link>
              
            </nav>
         </SheetContent>
      </Sheet>
   );
}
