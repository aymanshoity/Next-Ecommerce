import { Input } from "@/components/ui/input"

import * as React from "react";
import Link from "next/link";
import AuthBar from "./_components/auth_bar";
import MobileMenu from "./_components/mobile_menu";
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
export default function Header6() {
 
  return (
    <nav className="border bg-white w-full md:px-10 px-5 relative flex flex-row  items-center justify-between  h-20 shadow-md">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="flex flex-row items-center justify-start lg:flex-1 gap-4  h-full ">
        {/* Mobile Dropdown Menu */}
        <div className="lg:hidden  h-auto min-h-[40px] flex items-center">
          {/* <MobileSidebar />
        
                  <SidebarTrigger>
                    <Button variant="ghost" size="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4 6h16M4 12h8m-8 6h16"
                        />
                      </svg>
                    </Button>
                  </SidebarTrigger> */}
          <MobileMenu />
        </div>
        <Link className="lg:hidden  lg:text-2xl md:text-xl font-semibold" href="/">
          LOGO
        </Link>
        {/* Search Filter */}
        <Input className="w-1/2 hidden lg:flex   " type="text" placeholder="Search Product..." />
      </div>

      {/* Center - Desktop Menu */}
      <div className="hidden lg:flex   h-full">
        <ul className="flex gap-5 text-sm font-medium   ">
          <li className=" group flex flex-col items-center justify-center ">
            <Link href="#" className="hover:underline">
              Item 1
            </Link>
          </li>
          <li className="group flex flex-col items-center justify-center ">
            <button className="hover:underline  h-full">Parent</button>
            <div className="absolute left-0 top-full z-50 transition-all duration-2500 ease-linear hidden w-full border rounded-md bg-white p-5 shadow-md group-hover:block">
              <div className='w-full grid grid-cols-4 gap-10'>
                {components.map((component) => (
                  <div key={component.title} className="flex flex-row gap-5 items-center justify-center">
                    <div className="size-20 bg-amber-200"></div>
                    <div className="">
                      <p>{component.title}</p>
                      <p>{component.description.slice(1, 20)}</p>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </li>
          {/* Logo */}
          <Link href="/" className="text-2xl font-semibold flex flex-col items-center justify-center">
            LOGO
          </Link>
          <li className="flex flex-col items-center justify-center ">
            <Link href="#" className="hover:underline">
              Item 3
            </Link>
          </li>
          <li className="flex flex-col items-center justify-center ">
            <Link href="#" className="hover:underline">
              Item 4
            </Link>
          </li>
        </ul>
      </div>

      {/* Right Side - Button */}
      <AuthBar />
    </nav>
  );
}
