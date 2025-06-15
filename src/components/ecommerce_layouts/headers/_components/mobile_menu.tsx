"use client"
import * as React from "react"
import {
  Sheet,
  SheetContent,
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
      <SheetContent side="left" className="w-[250px]">
        <SheetTitle className="sr-only">Sidebar Menu</SheetTitle>
        <SheetHeader>
          <div>
            <p className="m-2">Search Product</p>
            <Input type="text" placeholder="Search Product..." />
          </div>
        </SheetHeader>

        {navMenu?.map((menu, idx) => {
          const isOpen = activeIndex === idx

          return (
            <Collapsible
              key={idx}
              open={isOpen}
              onOpenChange={(open) => {
                setActiveIndex(open ? idx : null)
              }}
              className="w-full px-5"
            >
              <CollapsibleTrigger className="w-full">
                <div className="w-full flex flex-row  justify-between border-b-[1px]   hover:bg-[#eeeeee]  cursor-pointer">
                  <span className="flex flex-wrap">{menu.title} {menu.quantity}</span>
                  {menu.children.length!==0 && <>
                     {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  </>}
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent className="pl-5 text-sm ">
                {menu.children.map((child, cIdx) => (
                  <div key={cIdx} className="py-1 ">
                    <Link href={child.path}>
                      <span
                        className={`block ${
                          active === child.path ? "font-bold" : ""
                        }`}
                      >
                        {child.title}
                      </span>
                    </Link>
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>
          )
        })}
      </SheetContent>
    </Sheet>
  )
}
