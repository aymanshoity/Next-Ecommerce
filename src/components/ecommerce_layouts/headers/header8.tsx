import { Input } from "@/components/ui/input"

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOutAction } from "@/features/auth/actions/actions"
import { createClient } from "@/utils/supabase/server";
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
export default async function Header8() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const auth = () => {
    return user ? (
      <div className="flex items-center gap-4">
        Hey, {user.email}!
        <form action={signOutAction}>
          <Button type="submit" variant={"outline"}>
            Sign out
          </Button>
        </form>
      </div>
    ) : (
      <div className="flex gap-4">
        <Button asChild size="sm" variant={"outline"}>
          <Link href="/sign-in">Sign in</Link>
        </Button>
        <Button asChild size="sm" variant={"default"}>
          <Link href="/sign-up">Sign up</Link>
        </Button>
      </div>
    );
  }
  return (
    <nav className="w-full relative bg-background px-10  h-fit  shadow-md">
      <section className="my-3">
        {/* Logo */}
        <Link href="/"><h1 className=" text-center text-2xl font-semibold ">
          LOGO</h1>
        </Link>
      </section>
      <section className="w-full h-16   grid grid-cols-3  items-center justify-between  ">
        {/* Left Side - Mobile Menu & Logo */}
        <div className="flex flex-1 items-center gap-4 ">
          {/* Mobile Dropdown Menu */}
          <div className="lg:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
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
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    Profile
                    <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Billing
                    <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Settings
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Keyboard shortcuts
                    <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Team</DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>Email</DropdownMenuItem>
                        <DropdownMenuItem>Message</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>More...</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                  <DropdownMenuItem>
                    New Team
                    <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>GitHub</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuItem disabled>API</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  Log out
                  <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {/* Logo */}
            <Link href="/" className="text-xl font-semibold">
              LOGO
            </Link>
          </div>

          {/* Search Filter */}
          <Input className="w-1/2 hidden  lg:flex " type="text" placeholder="Search Product..." />
        </div>

        {/* Center - Desktop Menu */}
        <div className="hidden  lg:flex justify-center z-10  h-full">
        <ul className="flex gap-5 text-sm font-medium   ">
          <li className=" group flex flex-col items-center justify-center ">
            <Link href="#" className="hover:underline">
              Item 1
            </Link>
          </li>
          <li className="group  flex flex-col items-center justify-center ">
            <button className="hover:underline  h-full">Parent</button>
            <div className="absolute left-0 top-full  transition-all duration-2500 ease-linear hidden w-full border rounded-md bg-white p-5 shadow-md group-hover:block">
             <div className='w-full grid grid-cols-4 gap-10'>
             {components.map((component) => (
                <div key={component.title} className="flex flex-row gap-5 items-center justify-center">
                  <div className="size-20 bg-amber-200"></div>
                  <div className="">
                    <p>{component.title}</p>
                    <p>{component.description.slice(1,20)}</p>
                  </div>

                </div>
              ))}
             </div>
            </div>
          </li>
      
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
        <div className="flex-1  p-2 flex flex-row justify-end">
          <div className="">{auth()}</div>
        </div>
      </section>


    </nav>
  );
}
