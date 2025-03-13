"use client"
 
import * as React from "react"
import { Check, ChevronDown } from "lucide-react"
 
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
   Command,
   CommandEmpty,
   CommandGroup,
   CommandInput,
   CommandItem,
   CommandList,
 } from "@/components/ui/command"
 import {
   Popover,
   PopoverContent,
   PopoverTrigger,
 } from "@/components/ui/popover"
  
 interface CategoryList {
   categorylist: object
}


function CategoryBox({categorylist}:CategoryList) {
   const [open, setOpen] = React.useState(false)
   const [value, setValue] = React.useState("")
  return (
   <Popover open={open} onOpenChange={setOpen}>
   <PopoverTrigger asChild>
     <span
       className="w-[200px] flex justify-between border-b-2"
     >
       {value
         ? categorylist.find((category) => category.value === value)?.label
         : categorylist[0].label}
       <ChevronDown className="opacity-50" />
     </span>
   </PopoverTrigger>
   <PopoverContent className="w-[200px] p-0">
     <Command>
       <CommandInput placeholder="Search category..." className="h-9" />
       <CommandList>
         <CommandEmpty>No category found.</CommandEmpty>
         <CommandGroup>
           {categorylist.map((category) => (
             <CommandItem
               key={category.value}
               value={category.value}
               onSelect={(currentValue) => {
                 setValue(currentValue === value ? "" : currentValue)
                 setOpen(false)
               }}
             >
               {category.label}
               <Check
                 className={cn(
                   "ml-auto",
                   value === category.value ? "opacity-100" : "opacity-0"
                 )}
               />
             </CommandItem>
           ))}
         </CommandGroup>
       </CommandList>
     </Command>
   </PopoverContent>
 </Popover>
  )
}

export default CategoryBox