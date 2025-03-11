"use client"
import { Check, ChevronDown } from "lucide-react";
import * as React from "react"
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { cn } from "@/lib/utils"



const fullQuantity = Array.from({ length: 100 }, (_, i) => i + 1);


function SelectAttribute2() {
  const [quantity, setQuantity] = useState<number>(1)
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  return (
    <div className='flex md:flex-row flex-col md:items-center items-start gap-10'>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>

          <span>
            <p>Quantity</p>
            <span aria-expanded={open}
              className="w-[100px] flex justify-between  cursor-pointer border-b-2">

              <p>{value ? ` ${value}` : quantity}</p>
              <ChevronDown className="opacity-50" />
            </span>
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-[100px] p-0">
          <Command>
            <CommandList>

              <CommandGroup>
                {fullQuantity.map((quantity) => (
                  <CommandItem
                    key={quantity}
                    value={quantity}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue)
                      setOpen(false)
                    }}
                  >
                    {quantity}
                    <Check
                      className={cn(
                        "ml-auto",
                        value === quantity ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

    </div>
  )
}

export default SelectAttribute2