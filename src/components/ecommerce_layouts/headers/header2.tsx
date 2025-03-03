"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
// import { signOutAction } from "@/features/auth/actions/actions"
// import { createClient } from "@/utils/supabase/server"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Modal Window",
    href: "/docs/ui/modal-window",
    description:
      "A customizable dialog box that captures user attention and requires interaction before continuing.",
  },
  {
    title: "Floating Card",
    href: "/docs/ui/floating-card",
    description:
      "A sleek preview card that provides additional information on hover or focus.",
  },
  {
    title: "Loading Indicator",
    href: "/docs/ui/loading-indicator",
    description:
      "A visual cue that represents the progress of a background operation or data loading.",
  },
  {
    title: "Scrollable Container",
    href: "/docs/ui/scrollable-container",
    description: "A content area that allows smooth vertical or horizontal scrolling.",
  },
  {
    title: "Navigation Tabs",
    href: "/docs/ui/navigation-tabs",
    description:
      "A user-friendly navigation system that organizes content into distinct tabbed sections.",
  },
  {
    title: "Info Tooltip",
    href: "/docs/ui/info-tooltip",
    description:
      "A small popup providing extra context or information when hovering over an element.",
  },
  {
    title: "Carousel",
    href: "/docs/ui/carousel",
    description:
      "A rotating slideshow component for displaying multiple images or content items dynamically.",
  },
  {
    title: "Toast Notification",
    href: "/docs/ui/toast-notification",
    description:
      "A brief, auto-dismissable message used to inform users of a system event or action feedback.",
  },
  {
    title: "Accordion",
    href: "/docs/ui/accordion",
    description:
      "A collapsible section that organizes content efficiently in an expandable manner.",
  },
  {
    title: "Command Palette",
    href: "/docs/ui/command-palette",
    description:
      "A quick-access panel for searching and executing commands within an application.",
  },
  {
    title: "Stepper",
    href: "/docs/ui/stepper",
    description:
      "A visual representation of a multi-step process, guiding users through sequential steps.",
  },
  {
    title: "Side Drawer",
    href: "/docs/ui/side-drawer",
    description:
      "A sliding panel that provides additional options or navigation without disrupting the main content.",
  },
  {
    title: "Dropdown Menu",
    href: "/docs/ui/dropdown-menu",
    description:
      "A list of selectable options that appears when clicking or hovering over a trigger element.",
  },
  {
    title: "Badge",
    href: "/docs/ui/badge",
    description:
      "A small, attention-grabbing label that highlights statuses, counts, or categories.",
  },
];




export default function Header2() {

  // const supabase = await createClient();

  // const {
  //   data: { user },
  // } = await supabase.auth.getUser();

  // const auth = () =>{
  //   return user ? (
  //       <div className="flex items-center gap-4">
  //         Hey, {user.email}!
  //         <form action={signOutAction}>
  //           <Button type="submit" variant={"outline"}>
  //             Sign out
  //           </Button>
  //         </form>
  //       </div>
  //     ) : (
  //       <div className="flex gap-4">
  //         <Button asChild size="sm" variant={"outline"}>
  //           <Link href="/sign-in">Sign in</Link>
  //         </Button>
  //         <Button asChild size="sm" variant={"default"}>
  //           <Link href="/sign-up">Sign up</Link>
  //         </Button>
  //       </div>
  //     );
  // }
  return (
    <header className="bg-white">
      <nav className="mx-auto flex  items-center justify-between p-6 lg:px-8 border" aria-label="Global">

        <div className="flex flex-row justify-between lg:flex-1 lg:gap-x-12 border">
          <div className=""><Link href='/'>Logo</Link></div>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[600px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/"
                        >
                          <div className="h-6 w-6" />
                          <div className="mb-2 mt-4 text-lg font-medium">
                            shadcn/ui
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Beautifully designed components built with Radix UI and
                            Tailwind CSS.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/docs" title="Introduction">
                      Re-usable components built using Radix UI and Tailwind CSS.
                    </ListItem>
                    <ListItem href="/docs/installation" title="Installation">
                      How to install dependencies and structure your app.
                    </ListItem>
                    <ListItem href="/docs/primitives/typography" title="Typography">
                      Styles for headings, paragraphs, lists...etc
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-5 lg:w-[800px] ">
                    {components.map((component) => (
                      <ListItem
                        key={component.title}
                        title={component.title}
                        href={component.href}
                      >
                        {component.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/docs" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Documentation
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        {/* <div className="hidden lg:flex lg:gap-x-12">{auth()}</div> */}
        <div className="flex flex-row justify-end lg:flex-1 gap-4">
          <Button asChild size="sm" variant={"outline"}>
            <Link href="/sign-in">Sign in</Link>
          </Button>
          <Button asChild size="sm" variant={"default"}>
            <Link href="/sign-up">Sign up</Link>
          </Button>
        </div>

      </nav>
    </header>

  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
