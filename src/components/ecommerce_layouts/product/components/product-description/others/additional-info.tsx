import React from 'react'

// import { Button } from "@/components/ui/button"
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

function AdditionalInfo() {
   return (
      <Sheet>
         <SheetTrigger asChild>
            <p className='cursor-pointer px-3 py-1 bg-[#eeeeee] w-fit rounded-full shadow-sm'>Additional information</p>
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
                  
               </SheetClose>
            </SheetFooter>
         </SheetContent>
      </Sheet>
   )
}

export default AdditionalInfo