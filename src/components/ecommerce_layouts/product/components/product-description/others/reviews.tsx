import React from 'react'

import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
import {
   Sheet,
   SheetClose,
   SheetContent,
   SheetDescription,
   SheetFooter,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from "@/components/ui/sheet"

function Reviews() {
   return (
      <Sheet>
         <SheetTrigger asChild>
            <p className='cursor-pointer px-3 py-1 bg-[#eeeeee] w-fit rounded-full shadow-sm'>Reviews</p>
         </SheetTrigger>
         <SheetContent>
            <SheetHeader>
               <SheetTitle>Edit profile</SheetTitle>
               <SheetDescription>
                  Make changes to your profile here. Click save when you're done.
               </SheetDescription>
            </SheetHeader>
           
            <SheetFooter>
               <SheetClose asChild>
                  <Button type="submit">Save changes</Button>
               </SheetClose>
            </SheetFooter>
         </SheetContent>
      </Sheet>
   )
}

export default Reviews