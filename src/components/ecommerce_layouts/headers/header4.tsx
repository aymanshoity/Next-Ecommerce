"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-background p-4 shadow-md">
      {/* Left Side - Mobile Menu & Logo */}
      <div className="flex items-center gap-4">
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
            <DropdownMenuContent className="w-48">
              <DropdownMenuItem>
                <Link href="#">Item 1</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="#">Parent</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="pl-6">
                <Link href="#">Submenu 1</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="pl-6">
                <Link href="#">Submenu 2</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="#">Item 3</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Logo */}
        <Link href="/" className="text-xl font-semibold">
          shadcn/ui
        </Link>
      </div>

      {/* Center - Desktop Menu */}
      <div className="hidden lg:flex">
        <ul className="flex space-x-6 text-sm font-medium">
          <li>
            <Link href="#" className="hover:underline">
              Item 1
            </Link>
          </li>
          <li className="relative group">
            <button className="hover:underline">Parent</button>
            <ul className="absolute left-0 hidden w-40 rounded-md bg-white p-2 shadow-md group-hover:block">
              <li>
                <Link href="#" className="block px-4 py-2 hover:bg-gray-100">
                  Submenu 1
                </Link>
              </li>
              <li>
                <Link href="#" className="block px-4 py-2 hover:bg-gray-100">
                  Submenu 2
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link href="#" className="hover:underline">
              Item 3
            </Link>
          </li>
        </ul>
      </div>

      {/* Right Side - Button */}
      <div>
        <Button>Button</Button>
      </div>
    </nav>
  );
}
