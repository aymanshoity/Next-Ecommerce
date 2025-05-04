"use client"
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { title } from 'process'
import React from 'react'
import DashMenu from './_components/DashMenu'


function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const navItems = [
    { title: 'Profile', path: '/customer_dashboard/profile' },
    { title: 'Address', path: '/customer_dashboard/address' },
    { title: 'Order History', path: '/customer_dashboard/order_history' },
    { title: 'Return Policy', path: '/customer_dashboard/return_policy' },
    { title: 'Terms & Conditions', path: '/customer_dashboard/terms&condition' },
  ]
  return (
    <div className="flex lg:flex-row flex-col  bg-stone-100 p-8">
      {/* Sidebar */}
      <div className="h-screen w-64  text-black p-6 hidden lg:block">
        {/* Logo or Title */}
        <h1 className="text-xl  font-semibold mb-10">My Profile</h1>

        {/* Menu Items */}
        <ul className="space-y-4">
        {navItems.map((item) => (
        <li
          key={item.path}
          className={`p-2 rounded-md cursor-pointer ${
            pathname === item.path
              ? 'bg-stone-200 font-semibold'
              : 'hover:underline'
          }`}
        >
          <Link href={item.path}>{item.title}</Link>
        </li>
      ))}
        </ul>

      </div>
      
      {/* Main Content */}
      <div className="flex-1 p-8 bg-white min-h-[400px]">
        {children}
      </div>
      <DashMenu navMenu={navItems}/>
    </div>
  )
}

export default CustomerDashboardLayout