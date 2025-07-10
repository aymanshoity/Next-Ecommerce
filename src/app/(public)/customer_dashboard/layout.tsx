"use client"
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { title } from 'process'
import React from 'react'
import DashMenu from './_components/DashMenu'
import * as lucideIcons from 'lucide-react';
import { useDispatch } from 'react-redux'
import { logout } from '@/redux/features/user/userSlice'
import { signOutAction } from "@/features/auth/actions/actions"

function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const dispatch = useDispatch();
  const router = useRouter()
  const handleSignOut = () => {
    dispatch(logout());
  };
  const navItems = [
    { title: 'Profile', path: '/customer_dashboard/profile', icon: 'UserRoundPen' },
    { title: 'Address', path: '/customer_dashboard/address', icon: 'MapPinHouse' },
    { title: 'Order History', path: '/customer_dashboard/order_history', icon: 'NotebookPen' },
    { title: 'Return Policy', path: '/customer_dashboard/return_policy', icon: 'RotateCcw' },
    { title: 'Terms & Conditions', path: '/customer_dashboard/terms&condition', icon: 'ClipboardCheck' },
  ];
  const iconMap = navItems.reduce((acc, item) => {
    const Icon = lucideIcons[item.icon as keyof typeof lucideIcons];
    // Only add if Icon is a valid React component (function or object with $$typeof)
    if (
      typeof Icon === 'function' ||
      (typeof Icon === 'object' && Icon !== null && '$$typeof' in Icon)
    ) {
      acc[item.icon] = Icon as React.ElementType;
    }
    return acc;
  }, {} as Record<string, React.ElementType>);
  return (
    <div className="flex lg:flex-row flex-col gap-5  bg-stone-100 p-8">
      {/* Sidebar */}
      <div className="h-screen w-64  text-black p-6 hidden lg:block">
        {/* Logo or Title */}
        <h1 className="xl:text-xl  font-semibold mb-10">My Profile</h1>

        {/* Menu Items */}
        <ul className="space-y-4">
          {navItems.map((item) =>{
            const Icon = iconMap[item?.icon];
            return (
            
            <li
              key={item.path}
              className={`p-2 rounded-md  cursor-pointer ${pathname === item.path
                ? 'bg-stone-200 font-semibold'
                : 'hover:underline'
                }`}
            >
              <Link className='flex gap-3' href={item.path}>{Icon && <Icon className={``} size={20} />}{item.title}</Link>
            </li>

          )})}
          <form action={signOutAction}>
            <button type='submit' onClick={handleSignOut} className={`w-full cursor-pointer  flex gap-2 items-center ml-2 text-left`}>    <lucideIcons.LogOut />
            <li  className={` rounded-md hover:underline`}>Log out</li></button>
          </form>

        </ul>

      </div>
     

      {/* Main Content */}
      <div className="flex-1 p-8 bg-white lg:min-h-[400px]">
        {children}
      </div>
      {/* <DashMenu navMenu={navItems} /> */}
    </div>
  )
}

export default CustomerDashboardLayout