"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils"; // Shadcn's cn utility
import { Menu } from "lucide-react";
import * as lucideIcons from "lucide-react";

type NavItemsProps = {
  navMenu: {
    title: string;
    path: string;
  }[];
};

export default function DashMenu({ navMenu }: NavItemsProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
    setOpen(false);
  };

  return (
    <div className="fixed bottom-20 right-6 group z-50">
      {/* Floating menu */}
      <div
        className={cn(
          "flex flex-col items-center mb-4 space-y-3 transition-all duration-300",
          open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-5"
        )}
      >
        {navMenu?.map((item) => {
          // const icon = lucideIcons[item.icon as keyof typeof lucideIcons];
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => handleNavigation(item.path)}
              className="w-16 h-16 flex flex-col items-center justify-center shadow-2xl text-gray-500 bg-white rounded-full border border-gray-200 dark:border-gray-600 hover:text-gray-900 dark:hover:text-white dark:text-gray-400 hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-400 focus:outline-none"
            >
              {/* {icon && <Icon size={24} />} */}
              <p className="text-[8px] font-semibold">{item.title}</p>
            </button>
          );
        })}
      </div>

      {/* Main button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center justify-center text-white bg-black rounded-full w-14 h-14 hover:bg-black/80 focus:ring-4 focus:ring-stone-700 dark:focus:ring-blue-800 focus:outline-none transition-transform"
      >
        <Menu className="text-white" size={28} />
        <span className="sr-only">Open actions menu</span>
      </button>
    </div>
  );
}
