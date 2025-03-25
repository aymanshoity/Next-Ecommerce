"use client"
import { ChevronDown } from "lucide-react";
import * as React from "react"
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@radix-ui/react-dropdown-menu";
import { Button } from "@/components/ui/button";




function DropdownVerticalSelectAttribute() {
  const [size, setSize] = useState<string>("")
  const [color, setColor] = useState<string>("")
  return (
    <div className='flex w-full flex-col  justify-start items-start gap-10'>
     <div className="flex justify-between w-full">
      <p>Size</p>
      <DropdownMenu>
        <DropdownMenuTrigger className="relative" asChild>
          <span className="border-b-2 flex w-[160px] justify-between">
            <p>{size ? `Size: ${size}` : "Choose Size"}</p> <ChevronDown />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[160px]">
          <DropdownMenuRadioGroup value={size} onValueChange={setSize}>
            <DropdownMenuRadioItem value="Small">Small</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="Medium">Medium</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="Large">Large</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
     </div>
     <div className="flex justify-between w-full">
      <p>Size</p>
       {/* Color Dropdown */}
       <DropdownMenu>
        <DropdownMenuTrigger className="relative" asChild>
          <span className="border-b-2 flex w-[160px] justify-between">
            <p>{color ? `Color: ${color}` : "Choose Color"}</p> <ChevronDown />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[160px]">
          <DropdownMenuRadioGroup value={color} onValueChange={setColor}>
            <DropdownMenuRadioItem value="Red">Red</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="Blue">Blue</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="Green">Green</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
     </div>

     

      <Button onClick={() => {
        setColor("")
        setSize("")
      }} className="cursor-pointer " variant={'ghost'}>Clear</Button>
    </div>
  )
}

export default DropdownVerticalSelectAttribute