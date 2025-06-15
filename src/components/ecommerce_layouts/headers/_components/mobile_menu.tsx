"use client"
import * as React from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import CategoryTree from "../../shops/_components/_others/tree-select-category"
import SideBarCategoryTree from "./category_menu"

type MobileMenuProps = {
  navMenu: {
    title: string
    path: string,
    quantity: number
    children: {
      title: string
      path: string
      children: any[]
    }[]
  }[]
}

export default function MobileMenu({ navMenu }: MobileMenuProps) {
  const path = usePathname()
  const [active, setActive] = React.useState('')
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  React.useEffect(() => {
    setActive(path)
  }, [path])

  return (
    <Sheet>
      {/* Custom Trigger */}
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>

      {/* Sidebar Content */}
      <SheetContent side="left" className="w-[250px] ">
        <SheetTitle className="sr-only">Sidebar Menu</SheetTitle>
        <SheetHeader>
          <div>
            <p className="m-2">Search Product</p>
            <Input type="text" placeholder="Search Product..." />
          </div>
        </SheetHeader>
        <SheetDescription className="px-5">
         <CategoryTree data={navMenu}/>
      </SheetDescription>

      </SheetContent>
    </Sheet>
   
  )
}
