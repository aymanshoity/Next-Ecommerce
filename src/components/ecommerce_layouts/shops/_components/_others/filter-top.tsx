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
import { SlidersHorizontal } from 'lucide-react'

function FilterTop() {
   return (
      <Sheet>
         <SheetTrigger asChild>
            <span className='cursor-pointer flex gap-3'><SlidersHorizontal /> FilterTop</span>
         </SheetTrigger>
         <SheetContent className=' h-[400px]' side='top'>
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

export default FilterTop