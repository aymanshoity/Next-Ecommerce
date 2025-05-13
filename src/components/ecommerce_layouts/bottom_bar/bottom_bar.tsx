"use client"
import { Button } from '@/components/ui/button'
import { Loader2, Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import React, { JSX, useState } from 'react'
import * as lucideIcons from 'lucide-react';
import Link from 'next/link'
import { usePathname } from 'next/navigation'
// type BottomBarProps = {
//   navMenu: {
//     title: string;
//     path: string;
//     children: {
//       title: string;
//       path: string;
//       children: any[]; // or same structure recursively if you want to be strict
//     }[];
//   }[];
// };

type BottomBarProps = {
  navMenu: {
    title: string;
    path: string;
  }[];
};

function BottomBar({ navMenu }: BottomBarProps) {
  const path=usePathname()
  // const iconMap = navMenu.reduce((acc, item) => {
  //   const Icon = lucideIcons[item.icon as keyof typeof lucideIcons]; // Access the icon component dynamically
  //   if (Icon) acc[item.icon] = Icon; // Map the string to the component
  //   return acc;
  // }, {} as Record<string, React.ElementType>);
  return (
    <div className='lg:hidden bg-white shadow-2xl  h-16 w-full fixed bottom-0 left-0  z-30  '>
      <div className='grid grid-cols-5 gap-5 h-full  w-full'>
        {navMenu.map((item, index) => {
          // const Icon = iconMap[item.icon];
          // get real icon component
          return (
            <Link href={`${item?.path}`} key={index} className={`relative overflow-hidden group   flex flex-col items-center justify-center ${path===item.path ? 'bg-black/20':'bg-white'}`}>

              <div className="my-auto  flex flex-col items-center justify-center cursor-pointer">
                {/* {Icon && <Icon className={``} size={20} />} */}
                <span className={`text-xs ${path===item.path ? 'font-medium':'font-normal'}`}>{item.title}</span>

                {/* Water ripple effect */}
                <span className="absolute w-0 h-0  bg-black/10"></span>
              </div></Link>
          )
        })}

      </div>

    </div>
  )
}

export default BottomBar
