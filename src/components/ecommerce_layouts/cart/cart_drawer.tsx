import React from 'react'

import { Button } from "@/components/ui/button";
import {
   Sheet,
   SheetContent,
   SheetDescription,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from "@/components/ui/sheet"
import { ShoppingCart } from 'lucide-react'

function CartDrawer
() {
   return (
      <div>

         <Sheet>
            <SheetTrigger className="relative ml-5 w-fit cursor-pointer rounded-full">
                  <ShoppingCart className="size-5" />
                  <span className="absolute -right-3 -top-2 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">7</span>
              
            </SheetTrigger>
            <SheetContent>
               <SheetHeader>
                  <SheetTitle>Are you absolutely sure?</SheetTitle>
                  <SheetDescription>
                     This action cannot be undone. This will permanently delete your account
                     and remove your data from our servers.
                  </SheetDescription>
               </SheetHeader>
            </SheetContent>
         </Sheet>
      </div>
   )
}

export default CartDrawer
